<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    private function buildUniqueSlug(string $name, ?Category $ignoreCategory = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 2;

        while (
            Category::where('slug', $slug)
                ->when($ignoreCategory, function ($query) use ($ignoreCategory) {
                    $query->whereKeyNot($ignoreCategory->id);
                })
                ->exists()
        ) {
            $slug = $baseSlug.'-'.$counter;
            $counter++;
        }

        return $slug;
    }

    private function storeImage(Request $request): ?string
    {
        if (! $request->hasFile('image')) {
            return null;
        }

        $directory = public_path('uploads/categories');

        if (! File::isDirectory($directory)) {
            File::makeDirectory($directory, 0755, true);
        }

        $file = $request->file('image');
        $filename = uniqid('category_', true).'.'.$file->getClientOriginalExtension();
        $file->move($directory, $filename);

        return '/uploads/categories/'.$filename;
    }

    private function deleteImage(?string $imagePath): void
    {
        if (! $imagePath || Str::startsWith($imagePath, 'http')) {
            return;
        }

        $absolutePath = public_path(ltrim($imagePath, '/'));

        if (File::exists($absolutePath)) {
            File::delete($absolutePath);
        }
    }

    private function validateCategory(Request $request, ?Category $category = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('categories', 'name')->ignore(optional($category)->id)],
            'description' => ['nullable', 'string', 'max:1000'],
            'image' => ['nullable', 'image', 'max:5120'],
            'remove_image' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);
    }

    private function ensureFallbackCategory(): Category
    {
        return Category::firstOrCreate(
            ['slug' => 'uncategorized'],
            [
                'name' => 'Uncategorized',
                'description' => 'Fallback category for items without a primary category.',
                'is_active' => false,
                'sort_order' => ((int) Category::max('sort_order')) + 1,
            ]
        );
    }

    private function serializeCategory(Category $category, int $itemsCount = 0): array
    {
        return [
            'id' => $category->id,
            'name' => $category->name,
            'slug' => $category->slug,
            'description' => $category->description,
            'image_path' => $category->image_path,
            'is_active' => $category->is_active,
            'items_count' => $itemsCount,
            'updated_human' => optional($category->updated_at)->diffForHumans() ?: 'Just now',
        ];
    }

    public function index(Request $request): Response
    {
        $categories = Category::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        $productCounts = Product::query()
            ->selectRaw('category, COUNT(*) as total')
            ->groupBy('category')
            ->pluck('total', 'category');

        $serializedCategories = $categories->map(function (Category $category) use ($productCounts) {
            return $this->serializeCategory($category, (int) ($productCounts[$category->name] ?? 0));
        })->values()->all();

        return Inertia::render('Admin/Categories', [
            'stats' => [
                'total_categories' => count($serializedCategories),
                'active_categories' => collect($serializedCategories)->where('is_active', true)->count(),
                'total_items' => collect($serializedCategories)->sum('items_count'),
            ],
            'categories' => $serializedCategories,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/CategoryForm', [
            'category' => null,
        ]);
    }

    public function edit(Category $category): Response
    {
        $itemsCount = Product::query()->where('category', $category->name)->count();

        return Inertia::render('Admin/CategoryForm', [
            'category' => $this->serializeCategory($category, $itemsCount),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateCategory($request);
        $imagePath = $this->storeImage($request);

        Category::create([
            'name' => $validated['name'],
            'slug' => $this->buildUniqueSlug($validated['name']),
            'description' => $validated['description'] ?? null,
            'image_path' => $imagePath,
            'is_active' => array_key_exists('is_active', $validated) ? ! empty($validated['is_active']) : true,
            'sort_order' => ((int) Category::max('sort_order')) + 1,
        ]);

        $redirectRoute = $request->boolean('redirect_to_form') ? 'admin.categories.create' : 'admin.categories';

        return redirect()->route($redirectRoute)->with('success', 'Category created successfully.');
    }

    public function update(Request $request, Category $category): RedirectResponse
    {
        $validated = $this->validateCategory($request, $category);
        $previousName = $category->name;
        $updates = [
            'name' => $validated['name'],
            'slug' => $this->buildUniqueSlug($validated['name'], $category),
            'description' => $validated['description'] ?? null,
            'is_active' => array_key_exists('is_active', $validated) ? ! empty($validated['is_active']) : $category->is_active,
        ];

        if ($request->boolean('remove_image')) {
            $this->deleteImage($category->image_path);
            $updates['image_path'] = null;
        }

        if ($request->hasFile('image')) {
            $newImagePath = $this->storeImage($request);
            $this->deleteImage($category->image_path);
            $updates['image_path'] = $newImagePath;
        }

        $category->update($updates);

        if ($previousName !== $validated['name']) {
            Product::query()->where('category', $previousName)->update(['category' => $validated['name']]);
        }

        return redirect()->route('admin.categories')->with('success', 'Category updated successfully.');
    }

    public function destroy(Category $category): RedirectResponse
    {
        if ($category->slug === 'uncategorized') {
            return redirect()->route('admin.categories')->with('error', 'The Uncategorized category is reserved and cannot be deleted.');
        }

        $fallbackCategory = $this->ensureFallbackCategory();

        Product::query()
            ->where('category', $category->name)
            ->update(['category' => $fallbackCategory->name]);

        $this->deleteImage($category->image_path);
        $category->delete();

        return redirect()->route('admin.categories')->with('success', 'Category deleted and linked products were moved to Uncategorized.');
    }

    public function toggleActive(Category $category): RedirectResponse
    {
        $category->update([
            'is_active' => ! $category->is_active,
        ]);

        return redirect()->route('admin.categories')->with(
            'success',
            $category->fresh()->is_active ? 'Category is now visible publicly.' : 'Category has been hidden from public pages.'
        );
    }
}
