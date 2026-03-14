import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/inertia-react';
import { Inertia } from '@inertiajs/inertia';
import AdminLayout from '@/Layouts/AdminLayout';

const pageSize = 4;

function CategoryImage({ src, name }) {
    if (src) {
        return <img alt={name} className="h-full w-full object-cover" src={src} />;
    }

    return (
        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
            <span className="material-symbols-outlined text-[34px]">category</span>
        </div>
    );
}

export default function Categories({ stats = {}, categories = [] }) {
    const { flash } = usePage().props;
    const fileInputRef = useRef(null);
    const [search, setSearch] = useState('');
    const [sortMode, setSortMode] = useState('alpha');
    const [page, setPage] = useState(1);
    const [previewUrl, setPreviewUrl] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        image: null,
        is_active: true,
        redirect_to_form: false,
    });

    useEffect(() => {
        setPage(1);
    }, [search, sortMode]);

    useEffect(() => {
        if (data.image instanceof File) {
            const objectUrl = URL.createObjectURL(data.image);
            setPreviewUrl(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        }

        setPreviewUrl('');
        return undefined;
    }, [data.image]);

    const filteredCategories = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();
        let results = [...categories];

        if (normalizedSearch) {
            results = results.filter((category) => {
                return (
                    category.name.toLowerCase().includes(normalizedSearch) ||
                    (category.description || '').toLowerCase().includes(normalizedSearch)
                );
            });
        }

        results.sort((left, right) => {
            if (sortMode === 'recent') {
                return right.id - left.id;
            }

            return left.name.localeCompare(right.name);
        });

        return results;
    }, [categories, search, sortMode]);

    const totalPages = Math.max(1, Math.ceil(filteredCategories.length / pageSize));
    const safePage = Math.min(page, totalPages);
    const paginatedCategories = filteredCategories.slice((safePage - 1) * pageSize, safePage * pageSize);

    const submit = (event) => {
        event.preventDefault();
        post(route('admin.categories.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset('name', 'description', 'image');
                setData('is_active', true);
                setData('redirect_to_form', false);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            },
        });
    };

    const toggleVisibility = (category) => {
        Inertia.patch(route('admin.categories.toggle-active', category.id), {}, { preserveScroll: true });
    };

    const deleteCategory = (category) => {
        if (!window.confirm(`Delete ${category.name}? Products in it will be moved to Uncategorized.`)) return;
        Inertia.delete(route('admin.categories.destroy', category.id), { preserveScroll: true });
    };

    return (
        <>
            <Head title="Category Management" />
            <AdminLayout
                title="Category Management"
                subtitle="Organize categories, control visibility, and keep product grouping clean."
                searchPlaceholder="Search categories..."
                searchValue={search}
                onSearchChange={setSearch}
                showSearch
                headerActions={
                    <Link className="hidden rounded-full bg-primary px-4 py-2 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 sm:inline-flex" href={route('admin.categories.create')}>
                        Add New Category
                    </Link>
                }
            >
                {flash?.success ? (
                    <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                        {flash.success}
                    </div>
                ) : null}
                {flash?.error ? (
                    <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                        {flash.error}
                    </div>
                ) : null}

                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                <span className="material-symbols-outlined">layers</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Total Categories</p>
                                <p className="text-2xl font-bold text-slate-900">{stats.total_categories || 0}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                                <span className="material-symbols-outlined">visibility</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Active Publicly</p>
                                <p className="text-2xl font-bold text-slate-900">{stats.active_categories || 0}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 items-center justify-center rounded-full bg-primary/20 text-slate-900">
                                <span className="material-symbols-outlined">restaurant_menu</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Total Items Listed</p>
                                <p className="text-2xl font-bold text-slate-900">{stats.total_items || 0}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="relative min-w-[300px] flex-1">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                        <input
                            className="w-full rounded-xl border-none bg-slate-50 py-3 pl-12 pr-4 text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-primary"
                            placeholder="Search categories by name or description..."
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${sortMode === 'alpha' ? 'bg-primary text-slate-900' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                            type="button"
                            onClick={() => setSortMode('alpha')}
                        >
                            <span className="material-symbols-outlined text-lg">filter_list</span>
                            Sort by: A-Z
                        </button>
                        <button
                            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${sortMode === 'recent' ? 'bg-primary text-slate-900' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                            type="button"
                            onClick={() => setSortMode('recent')}
                        >
                            <span className="material-symbols-outlined text-lg">calendar_today</span>
                            Recent
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    {paginatedCategories.map((category) => (
                        <div key={category.id} className="group flex overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-primary">
                            <div className="relative h-full w-40 shrink-0">
                                <CategoryImage name={category.name} src={category.image_path} />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                    <div className="mb-2 flex items-start justify-between gap-4">
                                        <h3 className="text-xl font-bold text-slate-900">{category.name}</h3>
                                        <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${category.is_active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                            {category.is_active ? 'Active' : 'Hidden'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-500">{category.description || 'No description added for this category yet.'}</p>
                                    <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-600">
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-sm">inventory</span>
                                            {category.items_count} Items
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-sm">schedule</span>
                                            Updated {category.updated_human}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                                    <div className="flex gap-2">
                                        <Link className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100" href={route('admin.categories.edit', category.id)} title="Edit category">
                                            <span className="material-symbols-outlined text-xl">edit</span>
                                        </Link>
                                        <button className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50" title="Delete category" type="button" onClick={() => deleteCategory(category)}>
                                            <span className="material-symbols-outlined text-xl">delete</span>
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-medium text-slate-500">Visible</span>
                                        <button
                                            className={`relative h-5 w-10 rounded-full transition-all ${category.is_active ? 'bg-primary' : 'bg-slate-200'}`}
                                            type="button"
                                            onClick={() => toggleVisibility(category)}
                                        >
                                            <div className={`absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-all ${category.is_active ? 'right-0.5' : 'left-0.5'}`} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredCategories.length === 0 ? (
                    <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm font-medium text-slate-500">
                        No categories match your current search.
                    </div>
                ) : null}

                <section className="mx-auto mt-12 max-w-4xl rounded-xl border border-slate-200 bg-white p-8 shadow-lg">
                    <h3 className="mb-6 text-2xl font-bold text-slate-900">Create Quick Category</h3>
                    <form onSubmit={submit}>
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                            <div className="space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">Category Name</label>
                                    <input className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" placeholder="e.g. Desserts" type="text" value={data.name} onChange={(event) => setData('name', event.target.value)} />
                                    {errors.name ? <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p> : null}
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">Short Description</label>
                                    <textarea className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" placeholder="Describe what's in this category..." rows="3" value={data.description} onChange={(event) => setData('description', event.target.value)} />
                                    {errors.description ? <p className="mt-1 text-xs font-medium text-red-600">{errors.description}</p> : null}
                                </div>
                                <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                                    <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" checked={data.is_active} onChange={(event) => setData('is_active', event.target.checked)} />
                                    Visible on public pages
                                </label>
                            </div>
                            <div className="space-y-4">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">Category Thumbnail</label>
                                <button
                                    className="group flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-8 text-center transition-colors hover:bg-slate-50"
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    {previewUrl ? (
                                        <img alt="Category preview" className="h-40 w-full rounded-xl object-cover" src={previewUrl} />
                                    ) : (
                                        <>
                                            <span className="material-symbols-outlined text-4xl text-slate-400 transition-colors group-hover:text-primary">add_photo_alternate</span>
                                            <p className="mt-2 text-sm text-slate-500">Click to upload</p>
                                            <p className="mt-1 text-xs text-slate-400">PNG, JPG up to 5MB</p>
                                        </>
                                    )}
                                </button>
                                <input
                                    ref={fileInputRef}
                                    accept="image/png,image/jpeg,image/webp,image/gif"
                                    className="hidden"
                                    type="file"
                                    onChange={(event) => setData('image', event.target.files?.[0] || null)}
                                />
                                {errors.image ? <p className="text-xs font-medium text-red-600">{errors.image}</p> : null}
                            </div>
                        </div>
                        <div className="mt-8 flex justify-end gap-3">
                            <button
                                className="rounded-full border border-slate-200 px-6 py-2.5 font-semibold transition-colors hover:bg-slate-50"
                                type="button"
                                onClick={() => {
                                    reset();
                                    setData('is_active', true);
                                    if (fileInputRef.current) fileInputRef.current.value = '';
                                }}
                            >
                                Cancel
                            </button>
                            <button className="rounded-full bg-primary px-8 py-2.5 font-bold text-slate-900 shadow-md transition-all hover:bg-primary/90 disabled:opacity-70" disabled={processing} type="submit">
                                {processing ? 'Creating...' : 'Create Category'}
                            </button>
                        </div>
                    </form>
                </section>

                <div className="mt-12 flex items-center justify-between border-t border-slate-200 pb-12 pt-6">
                    <p className="text-sm text-slate-500">
                        Showing <span className="font-semibold">{filteredCategories.length === 0 ? 0 : (safePage - 1) * pageSize + 1}</span> to{' '}
                        <span className="font-semibold">{Math.min(safePage * pageSize, filteredCategories.length)}</span> of <span className="font-semibold">{filteredCategories.length}</span> categories
                    </p>
                    <div className="flex gap-2">
                        <button className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 disabled:opacity-40" disabled={safePage === 1} type="button" onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}>
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                            <button
                                key={pageNumber}
                                className={`flex size-10 items-center justify-center rounded-full border text-sm font-bold transition-colors ${pageNumber === safePage ? 'border-primary bg-primary text-slate-900' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                                type="button"
                                onClick={() => setPage(pageNumber)}
                            >
                                {pageNumber}
                            </button>
                        ))}
                        <button className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 disabled:opacity-40" disabled={safePage === totalPages} type="button" onClick={() => setPage((currentPage) => Math.min(totalPages, currentPage + 1))}>
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
