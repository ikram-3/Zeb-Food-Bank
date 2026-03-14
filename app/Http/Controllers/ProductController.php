<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    private function categories(): array
    {
        $categoryNames = Category::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->pluck('name')
            ->all();

        if (! empty($categoryNames)) {
            return $categoryNames;
        }

        return ['Burgers', 'Zingers', 'Wings', 'Deals', 'Traditional', 'Drinks', 'Desserts'];
    }

    private function hiddenCategoryNames(): array
    {
        return Category::query()
            ->where('is_active', false)
            ->pluck('name')
            ->all();
    }

    private function serializeProducts(Collection $products): array
    {
        return $products->map(function (Product $product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'category' => $product->category,
                'description' => $product->description,
                'price' => (float) $product->price,
                'price_label' => 'Rs. '.number_format((float) $product->price, 0),
                'stock' => $product->stock,
                'image_url' => $product->image_url,
                'badge_text' => $product->badge_text,
                'badge_tone' => $product->badge_tone,
                'is_active' => $product->is_active,
                'is_featured' => $product->is_featured,
            ];
        })->values()->all();
    }

    private function serializeProduct(Product $product): array
    {
        return $this->serializeProducts(collect([$product]))[0];
    }

    private function menuGroups(): array
    {
        $products = Product::query()->get()->groupBy('category');
        $categories = Category::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        if ($categories->isEmpty()) {
            return collect($this->categories())->map(function ($category) use ($products) {
                $items = $products->get($category, collect())->count();

                return [
                    'name' => $category,
                    'items' => $items,
                    'status' => $items > 0 ? 'Active' : 'Draft',
                ];
            })->values()->all();
        }

        return $categories->map(function (Category $category) use ($products) {
            $items = $products->get($category->name, collect())->count();

            return [
                'name' => $category->name,
                'items' => $items,
                'status' => $category->is_active ? 'Active' : 'Hidden',
            ];
        })->values()->all();
    }

    private function buildUniqueSlug(string $name, ?Product $ignoreProduct = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 2;

        while (
            Product::where('slug', $slug)
                ->when($ignoreProduct, function ($query) use ($ignoreProduct) {
                    $query->whereKeyNot($ignoreProduct->id);
                })
                ->exists()
        ) {
            $slug = $baseSlug.'-'.$counter;
            $counter++;
        }

        return $slug;
    }

    private function validateProduct(Request $request, ?Product $product = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['nullable', 'integer', 'min:0'],
            'image_url' => ['nullable', 'url', 'max:2048'],
            'description' => ['nullable', 'string'],
            'is_featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);
    }

    private function syncProductFromValidatedData(Product $product, array $validated): void
    {
        $isFeatured = !empty($validated['is_featured']);
        $isActive = array_key_exists('is_active', $validated) ? !empty($validated['is_active']) : $product->is_active;

        $product->update([
            'name' => $validated['name'],
            'slug' => $this->buildUniqueSlug($validated['name'], $product),
            'category' => $validated['category'],
            'description' => $validated['description'] ?? null,
            'price' => $validated['price'],
            'stock' => $validated['stock'] ?? 0,
            'image_url' => $validated['image_url'] ?? null,
            'badge_text' => $isFeatured ? 'Featured' : null,
            'badge_tone' => $isFeatured ? 'primary' : null,
            'is_active' => $isActive,
            'is_featured' => $isFeatured,
        ]);
    }

    public function adminDashboard(Request $request): Response
    {
        $products = Product::query()
            ->latest()
            ->limit(6)
            ->get();

        $orderCount = Order::query()->count();
        $paidRevenue = (float) Order::query()->where('payment_status', 'paid')->sum('total');
        $activeProducts = Product::query()->where('is_active', true)->count();
        $featuredProducts = Product::query()->where('is_featured', true)->count();
        $hiddenProducts = Product::query()->where('is_active', false)->count();
        $lowStockProducts = Product::query()->where('is_active', true)->where('stock', '<=', 10)->count();
        $activeCategories = Category::query()->where('is_active', true)->count();
        $recentOrders = Order::query()
            ->latest()
            ->limit(6)
            ->get()
            ->map(function (Order $order) {
                return [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'customer_name' => $order->customer_name,
                    'status' => $order->status,
                    'payment_status' => $order->payment_status,
                    'total' => 'Rs. '.number_format((float) $order->total, 0),
                    'placed_at' => optional($order->placed_at ?: $order->created_at)->format('M d, Y h:i A'),
                ];
            })
            ->values()
            ->all();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                [
                    'icon' => 'shopping_bag',
                    'iconClass' => 'bg-blue-100 text-blue-600',
                    'trendClass' => 'text-emerald-500',
                    'trendIcon' => 'trending_up',
                    'trend' => $orderCount > 0 ? '+Live' : '0',
                    'label' => 'Total Orders',
                    'value' => number_format($orderCount),
                ],
                [
                    'icon' => 'payments',
                    'iconClass' => 'bg-emerald-100 text-emerald-600',
                    'trendClass' => 'text-emerald-500',
                    'trendIcon' => 'trending_up',
                    'trend' => $paidRevenue > 0 ? '+Live' : '0',
                    'label' => 'Revenue',
                    'value' => 'Rs. '.number_format($paidRevenue, 0),
                ],
                [
                    'icon' => 'inventory',
                    'iconClass' => 'bg-amber-100 text-amber-600',
                    'trendClass' => 'text-slate-500',
                    'trendIcon' => 'inventory',
                    'trend' => number_format($activeProducts),
                    'label' => 'Active Products',
                    'value' => number_format($activeProducts),
                ],
            ],
            'products' => $this->serializeProducts($products),
            'recentOrders' => $recentOrders,
            'catalogSnapshot' => [
                [
                    'label' => 'Featured Products',
                    'value' => number_format($featuredProducts),
                    'description' => 'Items marked as featured across the live menu.',
                    'icon' => 'star',
                    'tone' => 'bg-primary/20 text-slate-900',
                ],
                [
                    'label' => 'Low Stock',
                    'value' => number_format($lowStockProducts),
                    'description' => 'Active products at or below the stock threshold.',
                    'icon' => 'inventory_2',
                    'tone' => 'bg-rose-100 text-rose-700',
                ],
                [
                    'label' => 'Hidden Products',
                    'value' => number_format($hiddenProducts),
                    'description' => 'Products currently not visible on public pages.',
                    'icon' => 'visibility_off',
                    'tone' => 'bg-slate-100 text-slate-700',
                ],
                [
                    'label' => 'Active Categories',
                    'value' => number_format($activeCategories),
                    'description' => 'Categories currently visible across the catalog.',
                    'icon' => 'category',
                    'tone' => 'bg-emerald-100 text-emerald-700',
                ],
            ],
        ]);
    }

    public function home(Request $request): Response
    {
        $hiddenCategoryNames = $this->hiddenCategoryNames();
        $featuredProducts = Product::query()
            ->where('is_active', true)
            ->where('is_featured', true)
            ->when(! empty($hiddenCategoryNames), function ($query) use ($hiddenCategoryNames) {
                $query->whereNotIn('category', $hiddenCategoryNames);
            })
            ->orderBy('sort_order')
            ->limit(6)
            ->get();

        return Inertia::render('Home', [
            'featuredProducts' => $this->serializeProducts($featuredProducts),
        ]);
    }

    public function orderNow(Request $request): Response
    {
        $hiddenCategoryNames = $this->hiddenCategoryNames();
        $products = Product::query()
            ->where('is_active', true)
            ->when(! empty($hiddenCategoryNames), function ($query) use ($hiddenCategoryNames) {
                $query->whereNotIn('category', $hiddenCategoryNames);
            })
            ->orderBy('category')
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('OrderNow', [
            'products' => $this->serializeProducts($products),
        ]);
    }

    public function menuPage(Request $request): Response
    {
        $hiddenCategoryNames = $this->hiddenCategoryNames();
        $products = Product::query()
            ->where('is_active', true)
            ->when(! empty($hiddenCategoryNames), function ($query) use ($hiddenCategoryNames) {
                $query->whereNotIn('category', $hiddenCategoryNames);
            })
            ->orderBy('category')
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('MenuPage', [
            'products' => $this->serializeProducts($products),
        ]);
    }

    public function adminMenuManagement(Request $request): Response
    {
        $products = Product::query()
            ->orderBy('category')
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('Admin/MenuManagement', [
            'menuGroups' => $this->menuGroups(),
            'products' => $this->serializeProducts($products),
        ]);
    }

    public function adminAddProduct(Request $request): Response
    {
        return Inertia::render('Admin/AddProduct', [
            'categories' => $this->categories(),
            'product' => null,
        ]);
    }

    public function adminEditProduct(Request $request, Product $product): Response
    {
        return Inertia::render('Admin/AddProduct', [
            'categories' => $this->categories(),
            'product' => $this->serializeProduct($product),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateProduct($request);

        Product::create([
            'name' => $validated['name'],
            'slug' => $this->buildUniqueSlug($validated['name']),
            'category' => $validated['category'],
            'description' => $validated['description'] ?? null,
            'price' => $validated['price'],
            'stock' => $validated['stock'] ?? 0,
            'image_url' => $validated['image_url'] ?? null,
            'badge_text' => !empty($validated['is_featured']) ? 'Featured' : null,
            'badge_tone' => !empty($validated['is_featured']) ? 'primary' : null,
            'is_active' => array_key_exists('is_active', $validated) ? !empty($validated['is_active']) : true,
            'is_featured' => !empty($validated['is_featured']),
            'sort_order' => (int) Product::max('sort_order') + 1,
        ]);

        return redirect()
            ->route('admin.add-product')
            ->with('success', 'Product saved to the database.');
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $this->validateProduct($request, $product);

        $this->syncProductFromValidatedData($product, $validated);

        return redirect()
            ->route('admin.menu-management')
            ->with('success', 'Product updated successfully.');
    }

    public function destroy(Request $request, Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()
            ->route('admin.menu-management')
            ->with('success', 'Product deleted successfully.');
    }

    public function toggleActive(Request $request, Product $product): RedirectResponse
    {
        $product->update([
            'is_active' => ! $product->is_active,
        ]);

        return redirect()
            ->route('admin.menu-management')
            ->with('success', $product->fresh()->is_active ? 'Product is now visible on the menu.' : 'Product has been hidden from the menu.');
    }

    public function toggleFeatured(Request $request, Product $product): RedirectResponse
    {
        $isFeatured = ! $product->is_featured;

        $product->update([
            'is_featured' => $isFeatured,
            'badge_text' => $isFeatured ? 'Featured' : null,
            'badge_tone' => $isFeatured ? 'primary' : null,
        ]);

        return redirect()
            ->route('admin.menu-management')
            ->with('success', $isFeatured ? 'Product marked as featured.' : 'Product removed from featured items.');
    }
}
