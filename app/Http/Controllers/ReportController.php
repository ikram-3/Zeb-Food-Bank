<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    private function normalizePeriod(?string $period): string
    {
        return in_array($period, ['today', '7d', '30d'], true) ? $period : '7d';
    }

    private function currentRange(string $period): array
    {
        $now = now();

        if ($period === 'today') {
            return [$now->copy()->startOfDay(), $now->copy()->endOfDay()];
        }

        if ($period === '30d') {
            return [$now->copy()->subDays(29)->startOfDay(), $now->copy()->endOfDay()];
        }

        return [$now->copy()->subDays(6)->startOfDay(), $now->copy()->endOfDay()];
    }

    private function previousRange(string $period, Carbon $currentStart): array
    {
        if ($period === 'today') {
            $start = $currentStart->copy()->subDay()->startOfDay();
            return [$start, $start->copy()->endOfDay()];
        }

        if ($period === '30d') {
            $start = $currentStart->copy()->subDays(30)->startOfDay();
            return [$start, $currentStart->copy()->subSecond()];
        }

        $start = $currentStart->copy()->subDays(7)->startOfDay();
        return [$start, $currentStart->copy()->subSecond()];
    }

    private function orderMoment(Order $order): Carbon
    {
        return ($order->placed_at ?: $order->created_at)->copy();
    }

    private function filterOrdersByRange(Collection $orders, Carbon $start, Carbon $end): Collection
    {
        return $orders->filter(function (Order $order) use ($start, $end) {
            $moment = $this->orderMoment($order);
            return $moment->betweenIncluded($start, $end);
        })->values();
    }

    private function formatMoney(float $value): string
    {
        return 'Rs. '.number_format($value, 0);
    }

    private function trend(float $current, float $previous): array
    {
        if ($previous <= 0) {
            if ($current <= 0) {
                return ['label' => '0%', 'direction' => 'flat'];
            }

            return ['label' => '+100%', 'direction' => 'up'];
        }

        $change = (($current - $previous) / $previous) * 100;
        $direction = $change > 0 ? 'up' : ($change < 0 ? 'down' : 'flat');

        return [
            'label' => sprintf('%s%s%%', $change > 0 ? '+' : '', number_format($change, 1)),
            'direction' => $direction,
        ];
    }

    private function distinctCustomerEmails(Collection $orders): Collection
    {
        return $orders
            ->pluck('customer_email')
            ->filter()
            ->map(fn ($email) => strtolower(trim((string) $email)))
            ->unique()
            ->values();
    }

    private function newCustomersCount(Collection $periodOrders, Collection $ordersBeforePeriod): int
    {
        $priorEmails = $this->distinctCustomerEmails($ordersBeforePeriod);

        return $this->distinctCustomerEmails($periodOrders)
            ->reject(fn ($email) => $priorEmails->contains($email))
            ->count();
    }

    private function revenueSeries(Collection $orders, string $period, Carbon $rangeStart): array
    {
        $points = [];

        if ($period === 'today') {
            for ($hour = 0; $hour < 24; $hour += 4) {
                $slotStart = $rangeStart->copy()->addHours($hour);
                $slotEnd = $slotStart->copy()->addHours(4)->subSecond();
                $value = $this->filterOrdersByRange($orders, $slotStart, $slotEnd)->sum(fn (Order $order) => (float) $order->total);
                $points[] = [
                    'label' => $slotStart->format('g A'),
                    'value' => round($value, 2),
                ];
            }
        } elseif ($period === '30d') {
            for ($day = 0; $day < 30; $day += 5) {
                $slotStart = $rangeStart->copy()->addDays($day);
                $slotEnd = $slotStart->copy()->addDays(4)->endOfDay();
                $value = $this->filterOrdersByRange($orders, $slotStart, $slotEnd)->sum(fn (Order $order) => (float) $order->total);
                $points[] = [
                    'label' => $slotStart->format('M j'),
                    'value' => round($value, 2),
                ];
            }
        } else {
            for ($day = 0; $day < 7; $day++) {
                $slotStart = $rangeStart->copy()->addDays($day);
                $slotEnd = $slotStart->copy()->endOfDay();
                $value = $this->filterOrdersByRange($orders, $slotStart, $slotEnd)->sum(fn (Order $order) => (float) $order->total);
                $points[] = [
                    'label' => $slotStart->format('D'),
                    'value' => round($value, 2),
                ];
            }
        }

        $maxValue = max(1, (float) collect($points)->max('value'));

        return [
            'points' => collect($points)->map(function (array $point) use ($maxValue) {
                return [
                    'label' => $point['label'],
                    'value' => $point['value'],
                    'formatted' => $this->formatMoney((float) $point['value']),
                    'height' => max(10, (int) round(($point['value'] / $maxValue) * 100)),
                ];
            })->all(),
            'max_value' => $maxValue,
        ];
    }

    private function paymentBreakdown(Collection $orders): array
    {
        $online = (float) $orders
            ->filter(fn (Order $order) => $order->payment_method === 'online_payment')
            ->sum(fn (Order $order) => (float) $order->total);

        $cash = (float) $orders
            ->filter(fn (Order $order) => $order->payment_method === 'cash_on_delivery')
            ->sum(fn (Order $order) => (float) $order->total);

        $total = max(0.0, $online + $cash);

        return [
            'online_amount' => $online,
            'cash_amount' => $cash,
            'online_percentage' => $total > 0 ? (int) round(($online / $total) * 100) : 0,
            'cash_percentage' => $total > 0 ? (int) round(($cash / $total) * 100) : 0,
        ];
    }

    private function topCategories(Collection $orders): array
    {
        $productCategoryMap = Product::query()
            ->get()
            ->mapWithKeys(fn (Product $product) => [strtolower($product->name) => $product->category]);

        $categoryTotals = [];

        foreach ($orders as $order) {
            foreach (($order->items ?: []) as $item) {
                $name = strtolower((string) ($item['name'] ?? ''));
                $category = $productCategoryMap[$name] ?? 'Uncategorized';
                $quantity = max(0, (int) ($item['quantity'] ?? 0));
                $categoryTotals[$category] = ($categoryTotals[$category] ?? 0) + $quantity;
            }
        }

        $totalSold = max(1, array_sum($categoryTotals));

        return collect($categoryTotals)
            ->sortDesc()
            ->take(4)
            ->map(function ($quantity, $name) use ($totalSold) {
                return [
                    'name' => $name,
                    'quantity' => $quantity,
                    'share' => (int) round(($quantity / $totalSold) * 100),
                ];
            })
            ->values()
            ->all();
    }

    private function summarizeItems(Order $order): string
    {
        $items = collect($order->items ?: []);

        if ($items->isEmpty()) {
            return 'No items recorded';
        }

        $summary = $items
            ->take(2)
            ->map(function ($item) {
                return sprintf('%sx %s', $item['quantity'] ?? 0, $item['name'] ?? 'Item');
            })
            ->implode(', ');

        $remaining = $items->count() - 2;

        if ($remaining > 0) {
            return $summary.', +'.$remaining.' more';
        }

        return $summary;
    }

    private function statusTone(string $status): string
    {
        return match ($status) {
            'completed' => 'green',
            'confirmed' => 'blue',
            'pending' => 'amber',
            'cancelled' => 'rose',
            default => 'slate',
        };
    }

    private function highValueOrders(Collection $orders): array
    {
        return $orders
            ->sortByDesc(fn (Order $order) => (float) $order->total)
            ->take(5)
            ->map(function (Order $order) {
                return [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'customer_name' => $order->customer_name,
                    'items_summary' => $this->summarizeItems($order),
                    'status' => ucfirst($order->status),
                    'status_tone' => $this->statusTone($order->status),
                    'amount' => $this->formatMoney((float) $order->total),
                    'avatar_seed' => strtoupper(substr((string) $order->customer_name, 0, 1)),
                ];
            })
            ->values()
            ->all();
    }

    private function filtersPayload(string $period): array
    {
        return [
            'period' => $period,
            'options' => [
                ['key' => 'today', 'label' => 'Today'],
                ['key' => '7d', 'label' => 'Last 7 Days'],
                ['key' => '30d', 'label' => 'Last 30 Days'],
            ],
        ];
    }

    public function index(Request $request): Response
    {
        $period = $this->normalizePeriod($request->query('period'));
        [$currentStart, $currentEnd] = $this->currentRange($period);
        [$previousStart, $previousEnd] = $this->previousRange($period, $currentStart);

        $orders = Order::query()->get();
        $currentOrders = $this->filterOrdersByRange($orders, $currentStart, $currentEnd);
        $previousOrders = $this->filterOrdersByRange($orders, $previousStart, $previousEnd);
        $ordersBeforeCurrent = $orders->filter(fn (Order $order) => $this->orderMoment($order)->lt($currentStart))->values();
        $ordersBeforePrevious = $orders->filter(fn (Order $order) => $this->orderMoment($order)->lt($previousStart))->values();

        $currentRevenue = (float) $currentOrders->sum(fn (Order $order) => (float) $order->total);
        $previousRevenue = (float) $previousOrders->sum(fn (Order $order) => (float) $order->total);
        $currentOrderCount = $currentOrders->count();
        $previousOrderCount = $previousOrders->count();
        $currentAverage = $currentOrderCount > 0 ? $currentRevenue / $currentOrderCount : 0;
        $previousAverage = $previousOrderCount > 0 ? $previousRevenue / $previousOrderCount : 0;
        $currentNewCustomers = $this->newCustomersCount($currentOrders, $ordersBeforeCurrent);
        $previousNewCustomers = $this->newCustomersCount($previousOrders, $ordersBeforePrevious);

        return Inertia::render('Admin/Reports', [
            'filters' => $this->filtersPayload($period),
            'metrics' => [
                [
                    'label' => 'Total Revenue',
                    'value' => $this->formatMoney($currentRevenue),
                    'icon' => 'payments',
                    'iconClass' => 'bg-green-100 text-green-600',
                    'trend' => $this->trend($currentRevenue, $previousRevenue),
                ],
                [
                    'label' => 'Avg. Order Value',
                    'value' => $this->formatMoney($currentAverage),
                    'icon' => 'receipt_long',
                    'iconClass' => 'bg-blue-100 text-blue-600',
                    'trend' => $this->trend($currentAverage, $previousAverage),
                ],
                [
                    'label' => 'Total Orders',
                    'value' => number_format($currentOrderCount),
                    'icon' => 'shopping_cart',
                    'iconClass' => 'bg-primary/20 text-slate-700',
                    'trend' => $this->trend($currentOrderCount, $previousOrderCount),
                ],
                [
                    'label' => 'New Customers',
                    'value' => number_format($currentNewCustomers),
                    'icon' => 'person_add',
                    'iconClass' => 'bg-purple-100 text-purple-600',
                    'trend' => $this->trend($currentNewCustomers, $previousNewCustomers),
                ],
            ],
            'revenueSeries' => $this->revenueSeries($currentOrders, $period, $currentStart),
            'paymentBreakdown' => $this->paymentBreakdown($currentOrders),
            'topCategories' => $this->topCategories($currentOrders),
            'highValueOrders' => $this->highValueOrders($currentOrders),
            'summary' => [
                'range_label' => $currentStart->format('M j').' - '.$currentEnd->format('M j, Y'),
                'category_count' => Category::query()->count(),
                'active_products' => Product::query()->where('is_active', true)->count(),
            ],
        ]);
    }

    public function export(Request $request): StreamedResponse
    {
        $period = $this->normalizePeriod($request->query('period'));
        [$currentStart, $currentEnd] = $this->currentRange($period);
        $orders = $this->filterOrdersByRange(Order::query()->get(), $currentStart, $currentEnd)
            ->sortByDesc(fn (Order $order) => $this->orderMoment($order)->timestamp)
            ->values();

        $filename = 'zeb-food-report-'.$period.'-'.now()->format('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($orders) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['Order Number', 'Customer', 'Email', 'Status', 'Payment Status', 'Payment Method', 'Total', 'Placed At']);

            foreach ($orders as $order) {
                fputcsv($handle, [
                    $order->order_number,
                    $order->customer_name,
                    $order->customer_email,
                    $order->status,
                    $order->payment_status,
                    $order->payment_method,
                    number_format((float) $order->total, 2, '.', ''),
                    $this->orderMoment($order)->format('Y-m-d H:i:s'),
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv',
        ]);
    }
}
