<?php

namespace App\Http\Middleware;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    private function buildAdminNotifications(Request $request): ?array
    {
        $user = $request->user();

        if (! $user || ! $user->is_admin) {
            return null;
        }

        $pendingOrders = Order::query()->where('status', 'pending')->count();
        $paymentPending = Order::query()->where('payment_status', 'pending')->count();
        $lowStockProducts = Product::query()->where('is_active', true)->where('stock', '<=', 10)->count();
        $hiddenProducts = Product::query()->where('is_active', false)->count();
        $hiddenCategories = Category::query()->where('is_active', false)->count();

        $items = collect([
            $pendingOrders > 0 ? [
                'id' => 'pending-orders',
                'icon' => 'receipt_long',
                'tone' => 'amber',
                'title' => $pendingOrders.' pending '.Str::plural('order', $pendingOrders),
                'message' => 'New orders are waiting for confirmation in the order queue.',
                'href' => route('admin.order-management'),
                'cta' => 'Review orders',
            ] : null,
            $paymentPending > 0 ? [
                'id' => 'pending-payments',
                'icon' => 'payments',
                'tone' => 'blue',
                'title' => $paymentPending.' payment '.Str::plural('update', $paymentPending).' pending',
                'message' => 'Orders are still awaiting payment confirmation or follow-up.',
                'href' => route('admin.order-management'),
                'cta' => 'Check payments',
            ] : null,
            $lowStockProducts > 0 ? [
                'id' => 'low-stock',
                'icon' => 'inventory_2',
                'tone' => 'rose',
                'title' => $lowStockProducts.' low-stock '.Str::plural('product', $lowStockProducts),
                'message' => 'Active products are below the stock threshold and need attention.',
                'href' => route('admin.menu-management'),
                'cta' => 'Open products',
            ] : null,
            $hiddenProducts > 0 ? [
                'id' => 'hidden-products',
                'icon' => 'visibility_off',
                'tone' => 'slate',
                'title' => $hiddenProducts.' hidden '.Str::plural('product', $hiddenProducts),
                'message' => 'Some products are currently not visible on public pages.',
                'href' => route('admin.menu-management'),
                'cta' => 'Manage visibility',
            ] : null,
            $hiddenCategories > 0 ? [
                'id' => 'hidden-categories',
                'icon' => 'category',
                'tone' => 'purple',
                'title' => $hiddenCategories.' hidden '.Str::plural('category', $hiddenCategories),
                'message' => 'Hidden categories can prevent products from appearing publicly.',
                'href' => route('admin.categories'),
                'cta' => 'Review categories',
            ] : null,
        ])->filter()->values()->all();

        return [
            'count' => count($items),
            'items' => $items,
        ];
    }

    public function version(Request $request)
    {
        return parent::version($request);
    }

    public function share(Request $request)
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user()
                    ? [
                        'id' => $request->user()->id,
                        'name' => $request->user()->name,
                        'email' => $request->user()->email,
                        'phone' => $request->user()->phone,
                        'is_admin' => $request->user()->is_admin,
                        'avatar_path' => $request->user()->avatar_path,
                    ]
                    : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'order_success' => fn () => $request->session()->get('order_success'),
                'pos_transaction' => fn () => $request->session()->get('pos_transaction'),
            ],
            'adminNotifications' => fn () => $this->buildAdminNotifications($request),
        ]);
    }
}
