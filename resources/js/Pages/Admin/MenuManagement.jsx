import React, { useMemo, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/inertia-react';
import { Inertia } from '@inertiajs/inertia';
import AdminLayout from '@/Layouts/AdminLayout';

export default function MenuManagement({ menuGroups = [], products = [] }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const categoryOptions = useMemo(() => ['all', ...menuGroups.map((group) => group.name)], [menuGroups]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const query = search.trim().toLowerCase();
            const matchesSearch =
                query.length === 0 ||
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                (product.description || '').toLowerCase().includes(query);

            const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
            const matchesStatus =
                statusFilter === 'all' ||
                (statusFilter === 'visible' && product.is_active) ||
                (statusFilter === 'hidden' && !product.is_active) ||
                (statusFilter === 'featured' && product.is_featured) ||
                (statusFilter === 'low-stock' && Number(product.stock) <= 10);

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [products, search, categoryFilter, statusFilter]);

    const summaryCards = [
        {
            label: 'Total Products',
            value: products.length,
            tone: 'bg-slate-100 text-slate-700',
            icon: 'inventory_2',
            note: 'All items currently stored in the catalog.',
        },
        {
            label: 'Visible Products',
            value: products.filter((product) => product.is_active).length,
            tone: 'bg-emerald-100 text-emerald-700',
            icon: 'visibility',
            note: 'Products currently available on the public side.',
        },
        {
            label: 'Featured Products',
            value: products.filter((product) => product.is_featured).length,
            tone: 'bg-primary/20 text-slate-900',
            icon: 'star',
            note: 'Items promoted in highlighted menu placements.',
        },
        {
            label: 'Low Stock',
            value: products.filter((product) => Number(product.stock) <= 10).length,
            tone: 'bg-rose-100 text-rose-700',
            icon: 'warning',
            note: 'Products that need stock attention soon.',
        },
    ];

    const toggleActive = (product) => {
        Inertia.patch(route('admin.products.toggle-active', product.id), {}, { preserveScroll: true });
    };

    const toggleFeatured = (product) => {
        Inertia.patch(route('admin.products.toggle-featured', product.id), {}, { preserveScroll: true });
    };

    const deleteProduct = (product) => {
        if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;
        Inertia.delete(route('admin.products.destroy', product.id), { preserveScroll: true });
    };

    return (
        <>
            <Head title="Menu Management" />
            <AdminLayout
                title="Menu Management"
                subtitle="Filter products, control visibility, and keep the menu organized without extra clutter."
                searchPlaceholder="Search categories or products..."
                searchValue={search}
                onSearchChange={setSearch}
                showSearch
                headerActions={
                    <Link className="hidden rounded-full bg-primary px-4 py-2 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 sm:inline-flex" href={route('admin.add-product')}>
                        Add New Product
                    </Link>
                }
            >
                {flash?.success ? (
                    <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        {flash.success}
                    </div>
                ) : null}

                {flash?.error ? (
                    <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                        {flash.error}
                    </div>
                ) : null}

                <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-2">
                    {summaryCards.map((card) => (
                        <div key={card.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">{card.label}</p>
                                    <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">{card.value}</p>
                                    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">{card.note}</p>
                                </div>
                                <div className={`rounded-2xl p-3 ${card.tone}`}>
                                    <span className="material-symbols-outlined">{card.icon}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_200px_200px]">
                        <label className="relative block">
                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <span className="material-symbols-outlined">search</span>
                            </span>
                            <input
                                className="w-full rounded-2xl border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm focus:border-primary focus:ring-primary"
                                placeholder="Search products, categories, or descriptions..."
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                            />
                        </label>

                        <select
                            className="rounded-2xl border-slate-200 bg-slate-50 text-sm focus:border-primary focus:ring-primary"
                            value={categoryFilter}
                            onChange={(event) => setCategoryFilter(event.target.value)}
                        >
                            {categoryOptions.map((category) => (
                                <option key={category} value={category}>
                                    {category === 'all' ? 'All Categories' : category}
                                </option>
                            ))}
                        </select>

                        <select
                            className="rounded-2xl border-slate-200 bg-slate-50 text-sm focus:border-primary focus:ring-primary"
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                        >
                            <option value="all">All Statuses</option>
                            <option value="visible">Visible</option>
                            <option value="hidden">Hidden</option>
                            <option value="featured">Featured</option>
                            <option value="low-stock">Low Stock</option>
                        </select>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {menuGroups.map((group) => (
                            <button
                                key={group.name}
                                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                                    categoryFilter === group.name ? 'bg-primary text-slate-900' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                                type="button"
                                onClick={() => setCategoryFilter((value) => (value === group.name ? 'all' : group.name))}
                            >
                                {group.name} · {group.items}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Product List</h3>
                            <p className="mt-1 text-sm text-slate-500">Showing {filteredProducts.length} of {products.length} products with live edit and visibility controls.</p>
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{filteredProducts.length} results</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                                    <th className="px-6 py-4 font-semibold">Product</th>
                                    <th className="px-6 py-4 font-semibold">Category</th>
                                    <th className="px-6 py-4 font-semibold">Price</th>
                                    <th className="px-6 py-4 font-semibold">Stock</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 text-right font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredProducts.map((product) => (
                                    <tr key={product.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="size-14 overflow-hidden rounded-2xl bg-slate-100">
                                                    {product.image_url ? (
                                                        <img alt={product.name} className="h-full w-full object-cover" src={product.image_url} />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-xs font-semibold text-slate-400">No Image</div>
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="truncate font-semibold text-slate-900">{product.name}</p>
                                                    <p className="mt-1 text-sm text-slate-500">
                                                        {product.category} · ID #{product.id}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{product.category}</td>
                                        <td className="px-6 py-4 font-semibold text-slate-900">{product.price_label}</td>
                                        <td className="px-6 py-4 text-slate-600">{product.stock}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    className={`rounded-full px-3 py-1 text-xs font-bold ${product.is_active ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                                    type="button"
                                                    onClick={() => toggleActive(product)}
                                                >
                                                    {product.is_active ? 'Visible' : 'Hidden'}
                                                </button>
                                                <button
                                                    className={`rounded-full px-3 py-1 text-xs font-bold ${product.is_featured ? 'bg-primary/20 text-slate-900 hover:bg-primary/30' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                                    type="button"
                                                    onClick={() => toggleFeatured(product)}
                                                >
                                                    {product.is_featured ? 'Featured' : 'Standard'}
                                                </button>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100"
                                                    href={route('admin.products.edit', product.id)}
                                                    title="Edit product"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                </Link>
                                                <button
                                                    className={`inline-flex size-10 items-center justify-center rounded-xl border transition ${
                                                        product.is_featured
                                                            ? 'border-primary/40 bg-primary/10 text-slate-900 hover:bg-primary/20'
                                                            : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                                                    }`}
                                                    type="button"
                                                    title={product.is_featured ? 'Remove featured' : 'Mark featured'}
                                                    onClick={() => toggleFeatured(product)}
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        {product.is_featured ? 'star' : 'star_outline'}
                                                    </span>
                                                </button>
                                                <button
                                                    className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100"
                                                    type="button"
                                                    title={product.is_active ? 'Hide product' : 'Show product'}
                                                    onClick={() => toggleActive(product)}
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        {product.is_active ? 'visibility_off' : 'visibility'}
                                                    </span>
                                                </button>
                                                <button
                                                    className="inline-flex size-10 items-center justify-center rounded-xl border border-rose-200 text-rose-600 transition hover:bg-rose-50"
                                                    type="button"
                                                    title="Delete product"
                                                    onClick={() => deleteProduct(product)}
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div className="p-8 text-center text-slate-500">No products match the current search or filter.</div>
                    ) : null}
                </div>
            </AdminLayout>
        </>
    );
}

