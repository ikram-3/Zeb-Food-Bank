import React from 'react';
import { Head, useForm, usePage, Link } from '@inertiajs/inertia-react';
import { Inertia } from '@inertiajs/inertia';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AddProduct({ categories = [], product = null }) {
    const { flash } = usePage().props;
    const isEditing = !!product;
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: product?.name || '',
        category: product?.category || categories[0] || 'Burgers',
        price: product?.price ?? '',
        stock: product?.stock ?? '',
        image_url: product?.image_url || '',
        description: product?.description || '',
        is_featured: !!product?.is_featured,
        is_active: product ? !!product.is_active : true,
    });

    const submit = (event) => {
        event.preventDefault();

        if (isEditing) {
            put(route('admin.products.update', product.id));
            return;
        }

        post(route('admin.products.store'), {
            onSuccess: () => {
                reset('name', 'price', 'stock', 'image_url', 'description', 'is_featured');
                setData('category', categories[0] || 'Burgers');
                setData('is_active', true);
            },
        });
    };

    const deleteProduct = () => {
        if (!isEditing) return;
        if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;

        Inertia.delete(route('admin.products.destroy', product.id));
    };

    return (
        <>
            <Head title={isEditing ? `Edit ${product.name}` : 'Add Product'} />
            <AdminLayout
                title={isEditing ? 'Product Editor' : 'Add Product'}
                subtitle={isEditing ? 'Update product details, visibility, and featured status.' : 'Create a new menu item with pricing, stock, and image link.'}
                searchPlaceholder="Search products..."
                headerActions={
                    <Link className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex" href={route('admin.menu-management')}>
                        Back to Menu Management
                    </Link>
                }
            >
                <form className="grid max-w-6xl gap-6 xl:grid-cols-[minmax(0,1fr)_360px]" onSubmit={submit}>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        {flash?.success ? (
                            <div className="mb-5 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white">{flash.success}</div>
                        ) : null}

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Product Name</label>
                                <input
                                    className="mt-1 w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary"
                                    type="text"
                                    placeholder="Zeb Special Burger"
                                    value={data.name}
                                    onChange={(event) => setData('name', event.target.value)}
                                />
                                {errors.name ? <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p> : null}
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Category</label>
                                <select
                                    className="mt-1 w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary"
                                    value={data.category}
                                    onChange={(event) => setData('category', event.target.value)}
                                >
                                    {categories.map((category) => (
                                        <option key={category}>{category}</option>
                                    ))}
                                </select>
                                {errors.category ? <p className="mt-1 text-xs font-medium text-red-600">{errors.category}</p> : null}
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Price</label>
                                <input
                                    className="mt-1 w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary"
                                    type="number"
                                    step="0.01"
                                    placeholder="499"
                                    value={data.price}
                                    onChange={(event) => setData('price', event.target.value)}
                                />
                                {errors.price ? <p className="mt-1 text-xs font-medium text-red-600">{errors.price}</p> : null}
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Stock</label>
                                <input
                                    className="mt-1 w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary"
                                    type="number"
                                    placeholder="120"
                                    value={data.stock}
                                    onChange={(event) => setData('stock', event.target.value)}
                                />
                                {errors.stock ? <p className="mt-1 text-xs font-medium text-red-600">{errors.stock}</p> : null}
                            </div>

                            <div className="md:col-span-2">
                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Image Link</label>
                                <input
                                    className="mt-1 w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary"
                                    type="url"
                                    placeholder="https://example.com/product-image.jpg"
                                    value={data.image_url}
                                    onChange={(event) => setData('image_url', event.target.value)}
                                />
                                {errors.image_url ? <p className="mt-1 text-xs font-medium text-red-600">{errors.image_url}</p> : null}
                            </div>

                            <div className="md:col-span-2">
                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Description</label>
                                <textarea
                                    className="mt-1 w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary"
                                    rows="5"
                                    placeholder="Write product description..."
                                    value={data.description}
                                    onChange={(event) => setData('description', event.target.value)}
                                />
                                {errors.description ? <p className="mt-1 text-xs font-medium text-red-600">{errors.description}</p> : null}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900">Product Options</h3>
                            <div className="mt-5 space-y-4">
                                <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                                    <input
                                        checked={data.is_featured}
                                        className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                                        type="checkbox"
                                        onChange={(event) => setData('is_featured', event.target.checked)}
                                    />
                                    Mark this item as featured on public product sections
                                </label>

                                <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                                    <input
                                        checked={data.is_active}
                                        className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                                        type="checkbox"
                                        onChange={(event) => setData('is_active', event.target.checked)}
                                    />
                                    Keep this product visible on public menu pages
                                </label>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900">Media</h3>
                            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                                    {data.image_url ? (
                                        <img alt={data.name || 'Product image'} className="h-full w-full object-cover" src={data.image_url} />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-sm font-medium text-slate-400">No image linked yet</div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <p className="text-sm font-semibold text-slate-900">Linked image preview</p>
                                    <p className="mt-1 text-sm text-slate-500">Use a direct image URL so the product card displays correctly on public pages and in admin lists.</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex flex-wrap justify-end gap-3">
                                {isEditing ? (
                                    <button className="rounded-lg border border-rose-200 px-5 py-2.5 font-semibold text-rose-600 transition hover:bg-rose-50" type="button" onClick={deleteProduct}>
                                        Delete Product
                                    </button>
                                ) : null}
                                <button
                                    className="rounded-lg border border-slate-200 px-5 py-2.5 text-slate-600 transition hover:bg-slate-50"
                                    type="button"
                                    onClick={() => {
                                        if (isEditing) {
                                            Inertia.visit(route('admin.menu-management'));
                                            return;
                                        }
                                        reset();
                                        setData('category', categories[0] || 'Burgers');
                                        setData('is_active', true);
                                    }}
                                >
                                    {isEditing ? 'Cancel' : 'Reset'}
                                </button>
                                <button className="rounded-lg bg-primary px-5 py-2.5 font-bold text-slate-900 hover:opacity-90 disabled:opacity-70" type="submit" disabled={processing}>
                                    {processing ? (isEditing ? 'Updating...' : 'Saving...') : isEditing ? 'Update Product' : 'Save Product'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </AdminLayout>
        </>
    );
}
