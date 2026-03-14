<?php

namespace App\Http\Controllers;

use App\Mail\OrderCompletedMail;
use App\Mail\OrderPlacedAdminMail;
use App\Mail\OrderPlacedCustomerMail;
use App\Mail\PaymentReceivedMail;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::latest()->get()->map(function ($order) {
            $receipt = $this->serializeOrderForSession($order);

            return [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer_name' => $order->customer_name,
                'customer_email' => $order->customer_email,
                'customer_phone' => $order->customer_phone,
                'items_count' => collect($order->items)->sum('quantity'),
                'total' => number_format((float) $order->total, 2, '.', ''),
                'status' => $order->status,
                'payment_status' => $order->payment_status,
                'payment_method' => $order->payment_method,
                'payment_method_label' => $receipt['payment_method'],
                'placed_at' => optional($order->placed_at ?: $order->created_at)->format('M d, Y h:i A'),
                'receipt' => $receipt,
            ];
        });

        return Inertia::render('Admin/OrderManagement', [
            'orders' => $orders,
        ]);
    }

    public function success(Request $request): Response|\Illuminate\Http\RedirectResponse
    {
        $orderSuccess = $request->session()->get('order_success');

        if (! $orderSuccess) {
            return redirect()->route('cart');
        }

        return Inertia::render('Pages/OrderSuccess', [
            'order' => $orderSuccess,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|string|email|max:255',
            'customer_phone' => 'required|string|max:50',
            'delivery_address' => 'required|string|max:500',
            'notes' => 'nullable|string|max:1000',
            'payment_method' => 'required|in:cash_on_delivery,online_payment',
            'donation_amount' => 'nullable|numeric|min:0',
            'items' => 'required|array|min:1',
            'items.*.name' => 'required|string|max:255',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        $items = collect($validated['items'])->map(function ($item) {
            $quantity = (int) $item['quantity'];
            $unitPrice = (float) $item['unit_price'];

            return [
                'name' => $item['name'],
                'quantity' => $quantity,
                'unit_price' => $unitPrice,
                'line_total' => round($quantity * $unitPrice, 2),
            ];
        })->values()->all();

        $subtotal = collect($items)->sum('line_total');
        $donationAmount = round((float) ($validated['donation_amount'] ?? 0), 2);
        $deliveryFee = 0;

        $order = Order::create([
            'order_number' => $this->generateOrderNumber(),
            'user_id' => optional($request->user())->id,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'],
            'customer_phone' => $validated['customer_phone'] ?? null,
            'delivery_address' => $validated['delivery_address'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'payment_method' => $validated['payment_method'],
            'payment_status' => 'pending',
            'status' => 'pending',
            'subtotal' => $subtotal,
            'delivery_fee' => $deliveryFee,
            'donation_amount' => $donationAmount,
            'total' => round($subtotal + $deliveryFee + $donationAmount, 2),
            'items' => $items,
            'placed_at' => now(),
        ]);

        $this->sendCustomerOrderEmail($order);
        $this->notifyAdminsAboutNewOrder($order);

        return redirect()->route('orders.success')->with('order_success', $this->serializeOrderForSession($order));
    }

    public function storePos(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'nullable|string|max:255',
            'customer_phone' => 'nullable|string|max:50',
            'notes' => 'nullable|string|max:1000',
            'payment_method' => 'required|in:cash,card,wallet',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $productIds = collect($validated['items'])->pluck('product_id')->unique()->values();
        $products = Product::query()
            ->whereIn('id', $productIds)
            ->where('is_active', true)
            ->get()
            ->keyBy('id');

        if ($products->count() !== $productIds->count()) {
            return redirect()
                ->route('pos.index')
                ->with('error', 'One or more products are no longer available in POS.');
        }

        $stockError = null;
        $items = collect($validated['items'])->map(function ($item) use ($products, &$stockError) {
            $product = $products->get($item['product_id']);
            $quantity = (int) $item['quantity'];

            if (! $product) {
                $stockError = 'A selected product could not be loaded.';

                return null;
            }

            if ((int) $product->stock >= 0 && $quantity > (int) $product->stock) {
                $stockError = $product->name.' only has '.(int) $product->stock.' in stock.';

                return null;
            }

            $unitPrice = (float) $product->price;

            return [
                'product_id' => $product->id,
                'name' => $product->name,
                'category' => $product->category,
                'quantity' => $quantity,
                'unit_price' => $unitPrice,
                'line_total' => round($quantity * $unitPrice, 2),
            ];
        })->filter()->values();

        if ($stockError) {
            return redirect()
                ->route('pos.index')
                ->with('error', $stockError);
        }

        $subtotal = (float) $items->sum('line_total');
        $orderNumber = $this->generateOrderNumber('POS');
        $customerName = trim((string) ($validated['customer_name'] ?? '')) ?: 'Walk-in Customer';
        $customerPhone = trim((string) ($validated['customer_phone'] ?? '')) ?: null;

        $order = DB::transaction(function () use ($request, $items, $subtotal, $orderNumber, $customerName, $customerPhone, $validated, $products) {
            $order = Order::create([
                'order_number' => $orderNumber,
                'user_id' => optional($request->user())->id,
                'customer_name' => $customerName,
                'customer_email' => 'pos+'.strtolower($orderNumber).'@zebfoodbank.local',
                'customer_phone' => $customerPhone,
                'delivery_address' => 'Counter Service',
                'notes' => $validated['notes'] ?? null,
                'payment_method' => $validated['payment_method'],
                'payment_status' => 'paid',
                'status' => 'completed',
                'subtotal' => $subtotal,
                'delivery_fee' => 0,
                'donation_amount' => 0,
                'total' => $subtotal,
                'items' => $items->all(),
                'placed_at' => now(),
            ]);

            foreach ($items as $item) {
                $product = $products->get($item['product_id']);
                if ($product) {
                    $remainingStock = max(0, (int) $product->stock - (int) $item['quantity']);
                    $product->update([
                        'stock' => $remainingStock,
                    ]);
                }
            }

            return $order;
        });

        return redirect()
            ->route('pos.index')
            ->with('success', 'POS transaction completed successfully.')
            ->with('pos_transaction', $this->serializeOrderForSession($order));
    }

    public function update(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
            'payment_status' => 'required|in:pending,paid,failed,refunded',
        ]);

        $paymentJustReceived = $order->payment_status !== 'paid' && $validated['payment_status'] === 'paid';
        $orderJustCompleted = $order->status !== 'completed' && $validated['status'] === 'completed';

        $order->update([
            'status' => $validated['status'],
            'payment_status' => $validated['payment_status'],
        ]);

        if ($paymentJustReceived) {
            $this->sendPaymentReceivedEmail($order->fresh());
        }

        if ($orderJustCompleted) {
            $this->sendOrderCompletedEmail($order->fresh());
        }

        return redirect()->route('admin.order-management')->with('success', 'Order status updated.');
    }

    protected function generateOrderNumber(string $prefix = 'ZEB')
    {
        do {
            $orderNumber = strtoupper($prefix).'-'.strtoupper(Str::random(8));
        } while (Order::where('order_number', $orderNumber)->exists());

        return $orderNumber;
    }

    protected function serializeOrderForSession(Order $order): array
    {
        return [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'customer_name' => $order->customer_name,
            'customer_email' => $order->customer_email,
            'customer_phone' => $order->customer_phone,
            'delivery_address' => $order->delivery_address,
            'payment_method' => match ($order->payment_method) {
                'online_payment' => 'Online Payment',
                'cash_on_delivery' => 'Cash on Delivery',
                'card' => 'Card Payment',
                'wallet' => 'Digital Wallet',
                'cash' => 'Cash',
                default => Str::headline((string) $order->payment_method),
            },
            'payment_status' => ucfirst((string) $order->payment_status),
            'status' => ucfirst((string) $order->status),
            'placed_at' => optional($order->placed_at ?: $order->created_at)->format('M d, Y h:i A'),
            'subtotal' => number_format((float) $order->subtotal, 2),
            'donation_amount' => number_format((float) $order->donation_amount, 2),
            'delivery_fee' => number_format((float) $order->delivery_fee, 2),
            'total' => number_format((float) $order->total, 2),
            'items_count' => collect($order->items)->sum('quantity'),
            'items' => collect($order->items)->map(function ($item) {
                return [
                    'name' => $item['name'],
                    'quantity' => $item['quantity'],
                    'unit_price' => number_format((float) $item['unit_price'], 2),
                    'line_total' => number_format((float) $item['line_total'], 2),
                ];
            })->values()->all(),
        ];
    }

    protected function sendCustomerOrderEmail(Order $order)
    {
        try {
            Mail::to($order->customer_email)->send(new OrderPlacedCustomerMail($order));
        } catch (\Throwable $exception) {
            report($exception);
        }
    }

    protected function notifyAdminsAboutNewOrder(Order $order)
    {
        $adminEmails = User::where('is_admin', true)->pluck('email')->filter()->unique()->values();

        foreach ($adminEmails as $email) {
            try {
                Mail::to($email)->send(new OrderPlacedAdminMail($order));
            } catch (\Throwable $exception) {
                report($exception);
            }
        }
    }

    protected function sendPaymentReceivedEmail(Order $order)
    {
        try {
            Mail::to($order->customer_email)->send(new PaymentReceivedMail($order));
        } catch (\Throwable $exception) {
            report($exception);
        }
    }

    protected function sendOrderCompletedEmail(Order $order)
    {
        try {
            Mail::to($order->customer_email)->send(new OrderCompletedMail($order));
        } catch (\Throwable $exception) {
            report($exception);
        }
    }
}
