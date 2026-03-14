<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PosController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Product::query()
            ->where('is_active', true)
            ->orderBy('category')
            ->orderBy('sort_order')
            ->get();

        $categories = Category::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->pluck('name')
            ->values()
            ->all();

        $todayTransactions = Order::query()
            ->where('order_number', 'like', 'POS-%')
            ->whereDate('created_at', today());

        $recentTransactions = Order::query()
            ->where('order_number', 'like', 'POS-%')
            ->latest()
            ->limit(6)
            ->get()
            ->map(function (Order $order) {
                return [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'customer_name' => $order->customer_name,
                    'payment_method' => $order->payment_method,
                    'total' => (float) $order->total,
                    'placed_at' => optional($order->placed_at ?: $order->created_at)->format('h:i A'),
                ];
            })
            ->values()
            ->all();

        return Inertia::render('POS/index', [
            'products' => $products->map(function (Product $product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'category' => $product->category,
                    'description' => $product->description,
                    'price' => (float) $product->price,
                    'stock' => (int) $product->stock,
                    'image_url' => $product->image_url,
                    'badge_text' => $product->badge_text,
                    'is_featured' => (bool) $product->is_featured,
                ];
            })->values()->all(),
            'categories' => $categories,
            'stats' => [
                'products' => $products->count(),
                'categories' => count($categories),
                'transactions_today' => (clone $todayTransactions)->count(),
                'revenue_today' => (float) (clone $todayTransactions)->sum('total'),
            ],
            'recentTransactions' => $recentTransactions,
        ]);
    }
}
