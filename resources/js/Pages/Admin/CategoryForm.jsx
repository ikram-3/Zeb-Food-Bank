import React, { useEffect, useRef, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

function PreviewCard({ src, name, description }) {
    return (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-[4/3] bg-slate-100">
                {src ? (
                    <img alt={name || 'Category preview'} className="h-full w-full object-cover" src={src} />
                ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                        <span className="material-symbols-outlined text-[40px]">category</span>
                    </div>
                )}
            </div>
            <div className="p-5">
                <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-bold text-slate-900">{name || 'Category name'}</h3>
                    <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">Preview</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{description || 'Category description preview will appear here.'}</p>
            </div>
        </div>
    );
}

export default function CategoryForm({ category = null }) {
    const isEditing = !!category;
    const fileInputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(category?.image_path || '');
    const { flash } = usePage().props;
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: category?.name || '',
        description: category?.description || '',
        image: null,
        is_active: category ? !!category.is_active : true,
        remove_image: false,
        redirect_to_form: true,
    });

    useEffect(() => {
        if (data.image instanceof File) {
            const objectUrl = URL.createObjectURL(data.image);
            setPreviewUrl(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        }

        setPreviewUrl(data.remove_image ? '' : category?.image_path || '');
        return undefined;
    }, [category?.image_path, data.image, data.remove_image]);

    const submit = (event) => {
        event.preventDefault();

        if (isEditing) {
            put(route('admin.categories.update', category.id), {
                forceFormData: true,
            });
            return;
        }

        post(route('admin.categories.store'), {
            forceFormData: true,
            onSuccess: () => {
                reset('name', 'description', 'image');
                setData('is_active', true);
                setData('remove_image', false);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            },
        });
    };

    return (
        <>
            <Head title={isEditing ? `Edit ${category.name}` : 'Add Category'} />
            <AdminLayout
                title={isEditing ? 'Edit Category' : 'Add Category'}
                subtitle={isEditing ? 'Update category details, image, and visibility.' : 'Create a new category for menu organization and product grouping.'}
                searchPlaceholder="Search categories..."
                headerActions={
                    <Link className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex" href={route('admin.categories')}>
                        Back to Categories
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
                <form className="grid max-w-6xl gap-6 xl:grid-cols-[minmax(0,1fr)_360px]" onSubmit={submit}>
                    <div className="space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="grid gap-5">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Category name</label>
                                    <input className="mt-2 w-full rounded-2xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" type="text" value={data.name} onChange={(event) => setData('name', event.target.value)} />
                                    {errors.name ? <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p> : null}
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Description</label>
                                    <textarea className="mt-2 w-full rounded-2xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" rows="5" value={data.description} onChange={(event) => setData('description', event.target.value)} />
                                    {errors.description ? <p className="mt-1 text-xs font-medium text-red-600">{errors.description}</p> : null}
                                </div>
                                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                                    <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" checked={data.is_active} onChange={(event) => setData('is_active', event.target.checked)} />
                                    Visible on public pages
                                </label>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Thumbnail</h3>
                                    <p className="mt-1 text-sm text-slate-500">Upload a category image for the admin card layout and previews.</p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    <input
                                        ref={fileInputRef}
                                        accept="image/png,image/jpeg,image/webp,image/gif"
                                        className="hidden"
                                        type="file"
                                        onChange={(event) => {
                                            setData('image', event.target.files?.[0] || null);
                                            setData('remove_image', false);
                                        }}
                                    />
                                    <button className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" onClick={() => fileInputRef.current?.click()}>
                                        Upload image
                                    </button>
                                    <button
                                        className="rounded-2xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                                        type="button"
                                        onClick={() => {
                                            setData('image', null);
                                            setData('remove_image', true);
                                            if (fileInputRef.current) fileInputRef.current.value = '';
                                        }}
                                    >
                                        Remove image
                                    </button>
                                </div>
                            </div>
                            {errors.image ? <p className="mt-3 text-xs font-medium text-red-600">{errors.image}</p> : null}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <PreviewCard description={data.description} name={data.name} src={previewUrl} />

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            {isEditing ? (
                                <div className="mb-5 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-600">
                                    Products currently linked to this category: <span className="font-bold text-slate-900">{category.items_count}</span>
                                </div>
                            ) : null}
                            <div className="flex flex-wrap justify-end gap-3">
                                <Link className="rounded-2xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50" href={route('admin.categories')}>
                                    Cancel
                                </Link>
                                <button className="rounded-2xl bg-primary px-5 py-2.5 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-70" disabled={processing} type="submit">
                                    {processing ? (isEditing ? 'Updating...' : 'Saving...') : isEditing ? 'Update Category' : 'Create Category'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </AdminLayout>
        </>
    );
}
