import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

const inputClassName =
    'mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10';

const textAreaClassName = `${inputClassName} min-h-[110px] resize-y`;
const checkboxClassName = 'h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary';

const emptyZone = () => ({ name: '', description: '', free_delivery: false });

function ErrorText({ message }) {
    return message ? <p className="mt-2 text-xs font-medium text-rose-600">{message}</p> : null;
}

function Avatar({ src, name, className = 'size-24' }) {
    if (src) {
        return <img alt={name || 'Profile'} className={`${className} rounded-3xl object-cover`} src={src} />;
    }

    return (
        <div className={`${className} flex items-center justify-center rounded-3xl bg-slate-100 text-slate-400`}>
            <span className="material-symbols-outlined text-[34px]">account_circle</span>
        </div>
    );
}

function SectionCard({ active, icon, title, meta, href }) {
    return (
        <Link
            preserveScroll
            href={href}
            className={`rounded-3xl border p-5 transition ${
                active ? 'border-primary/40 bg-primary/10 shadow-lg shadow-primary/10' : 'border-slate-200 bg-white shadow-sm hover:border-primary/25 hover:shadow-md'
            }`}
        >
            <div className="flex items-start gap-4">
                <div className={`flex size-12 items-center justify-center rounded-2xl ${active ? 'bg-primary text-slate-900' : 'bg-slate-100 text-slate-600'}`}>
                    <span className="material-symbols-outlined">{icon}</span>
                </div>
                <div className="min-w-0">
                    <p className="text-base font-bold text-slate-900">{title}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{meta}</p>
                </div>
            </div>
        </Link>
    );
}

function Shell({ title, description, aside, children }) {
    return (
        <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
            <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">{description}</p>
                </div>
                {aside}
            </div>
            <div>{children}</div>
        </div>
    );
}

export default function SettingsPage({ activeTab = 'profile', profile = {}, settings = {} }) {
    const { flash } = usePage().props;
    const fileInputRef = useRef(null);
    const [avatarPreview, setAvatarPreview] = useState(profile.avatar_path || '');

    const business = settings.business || {};
    const delivery = settings.delivery || {};
    const payments = settings.payments || {};

    const profileForm = useForm({
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        avatar: null,
        remove_avatar: false,
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const businessForm = useForm({
        store_name: business.store_name || '',
        store_address: business.store_address || '',
        contact_phone: business.contact_phone || '',
        business_email: business.business_email || '',
        service_hours: business.service_hours || '',
    });

    const deliveryForm = useForm({
        delivery_zones: delivery.zones?.length ? delivery.zones : [emptyZone()],
    });

    const paymentForm = useForm({
        cash_on_delivery_enabled: !!payments.cash_on_delivery_enabled,
        online_payment_enabled: !!payments.online_payment_enabled,
        online_payment_label: payments.online_payment_label || '',
        online_payment_notes: payments.online_payment_notes || '',
    });

    useEffect(() => {
        if (profileForm.data.avatar instanceof File) {
            const objectUrl = URL.createObjectURL(profileForm.data.avatar);
            setAvatarPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        }

        setAvatarPreview(profileForm.data.remove_avatar ? '' : profile.avatar_path || '');
        return undefined;
    }, [profile.avatar_path, profileForm.data.avatar, profileForm.data.remove_avatar]);

    const sections = useMemo(
        () => [
            { key: 'profile', icon: 'account_circle', title: 'Profile', meta: profile.email || 'Account details' },
            { key: 'business', icon: 'storefront', title: 'Business', meta: business.store_name || 'Brand details' },
            { key: 'delivery', icon: 'local_shipping', title: 'Delivery', meta: `${deliveryForm.data.delivery_zones.length} zones` },
            { key: 'payments', icon: 'payments', title: 'Payments', meta: paymentForm.data.online_payment_enabled ? 'Online enabled' : 'Cash on delivery' },
        ],
        [business.store_name, deliveryForm.data.delivery_zones.length, paymentForm.data.online_payment_enabled, profile.email]
    );

    const saveProfile = (event) => {
        event.preventDefault();
        profileForm.post(route('admin.settings.profile'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                profileForm.reset('avatar', 'current_password', 'password', 'password_confirmation');
                profileForm.setData('remove_avatar', false);
            },
        });
    };

    const saveBusiness = (event) => {
        event.preventDefault();
        businessForm.post(route('admin.settings.business'), { preserveScroll: true });
    };

    const saveDelivery = (event) => {
        event.preventDefault();
        deliveryForm.post(route('admin.settings.delivery'), { preserveScroll: true });
    };

    const savePayments = (event) => {
        event.preventDefault();
        paymentForm.post(route('admin.settings.payments'), { preserveScroll: true });
    };

    const setZoneValue = (index, field, value) => {
        deliveryForm.setData(
            'delivery_zones',
            deliveryForm.data.delivery_zones.map((zone, zoneIndex) => (zoneIndex === index ? { ...zone, [field]: value } : zone))
        );
    };

    return (
        <>
            <Head title="Admin Settings" />
            <AdminLayout
                title="Admin Settings"
                subtitle="Use focused sections instead of one long settings page."
                searchPlaceholder="Search settings..."
            >
                {flash?.success ? (
                    <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{flash.success}</div>
                ) : null}

                <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {sections.map((section) => (
                        <SectionCard
                            key={section.key}
                            active={activeTab === section.key}
                            href={route('admin.settings', { tab: section.key })}
                            icon={section.icon}
                            title={section.title}
                            meta={section.meta}
                        />
                    ))}
                </div>

                {activeTab === 'profile' ? (
                    <Shell
                        title="Profile and access"
                        description="Upload the admin image, update identity details, and change the password from one focused section."
                        aside={
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Current preview</p>
                                <div className="mt-4 flex items-center gap-4">
                                    <Avatar className="size-16" name={profileForm.data.name} src={avatarPreview} />
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-slate-900">{profileForm.data.name || 'Administrator'}</p>
                                        <p className="truncate text-sm text-slate-500">{profileForm.data.email || 'No email set'}</p>
                                    </div>
                                </div>
                            </div>
                        }
                    >
                        <form className="space-y-6" onSubmit={saveProfile}>
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                                    <div className="flex items-center gap-5">
                                        <Avatar name={profileForm.data.name} src={avatarPreview} />
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900">Profile image</h4>
                                            <p className="mt-1 text-sm text-slate-500">This image appears in the admin navbar and sidebar. If none is uploaded, the UI shows an icon.</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        <input
                                            ref={fileInputRef}
                                            accept="image/png,image/jpeg,image/webp,image/gif"
                                            className="hidden"
                                            type="file"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0] || null;
                                                profileForm.setData('avatar', file);
                                                profileForm.setData('remove_avatar', false);
                                            }}
                                        />
                                        <button className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" onClick={() => fileInputRef.current?.click()}>
                                            Upload image
                                        </button>
                                        <button
                                            className="rounded-2xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                                            type="button"
                                            onClick={() => {
                                                profileForm.setData('avatar', null);
                                                profileForm.setData('remove_avatar', true);
                                                if (fileInputRef.current) fileInputRef.current.value = '';
                                            }}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                                <ErrorText message={profileForm.errors.avatar} />
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
                                    <div className="grid gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Full name</label>
                                            <input className={inputClassName} type="text" value={profileForm.data.name} onChange={(event) => profileForm.setData('name', event.target.value)} />
                                            <ErrorText message={profileForm.errors.name} />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Email address</label>
                                            <input className={inputClassName} type="email" value={profileForm.data.email} onChange={(event) => profileForm.setData('email', event.target.value)} />
                                            <ErrorText message={profileForm.errors.email} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Phone number</label>
                                            <input className={inputClassName} type="text" value={profileForm.data.phone} onChange={(event) => profileForm.setData('phone', event.target.value)} />
                                            <ErrorText message={profileForm.errors.phone} />
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
                                    <div className="grid gap-5 md:grid-cols-2">
                                        <div className="md:col-span-2">
                                            <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Current password</label>
                                            <input className={inputClassName} type="password" value={profileForm.data.current_password} onChange={(event) => profileForm.setData('current_password', event.target.value)} />
                                            <ErrorText message={profileForm.errors.current_password} />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">New password</label>
                                            <input className={inputClassName} type="password" value={profileForm.data.password} onChange={(event) => profileForm.setData('password', event.target.value)} />
                                            <ErrorText message={profileForm.errors.password} />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Confirm password</label>
                                            <input className={inputClassName} type="password" value={profileForm.data.password_confirmation} onChange={(event) => profileForm.setData('password_confirmation', event.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button className="rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-70" disabled={profileForm.processing} type="submit">
                                    {profileForm.processing ? 'Saving profile...' : 'Save profile'}
                                </button>
                            </div>
                        </form>
                    </Shell>
                ) : null}

                {activeTab === 'business' ? (
                    <Shell
                        title="Business details"
                        description="Keep the brand and contact information short, clear, and easy to update."
                        aside={
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Live summary</p>
                                <div className="mt-4 space-y-3 text-sm text-slate-600">
                                    <div className="rounded-2xl bg-slate-50 px-4 py-3">{businessForm.data.store_name || 'Store name not set'}</div>
                                    <div className="rounded-2xl bg-slate-50 px-4 py-3">{businessForm.data.business_email || 'Business email not set'}</div>
                                    <div className="rounded-2xl bg-slate-50 px-4 py-3">{businessForm.data.service_hours || 'Service hours not set'}</div>
                                </div>
                            </div>
                        }
                    >
                        <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={saveBusiness}>
                            <div className="grid gap-5 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Store name</label>
                                    <input className={inputClassName} type="text" value={businessForm.data.store_name} onChange={(event) => businessForm.setData('store_name', event.target.value)} />
                                    <ErrorText message={businessForm.errors.store_name} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Store address</label>
                                    <textarea className={textAreaClassName} rows="4" value={businessForm.data.store_address} onChange={(event) => businessForm.setData('store_address', event.target.value)} />
                                    <ErrorText message={businessForm.errors.store_address} />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Contact phone</label>
                                    <input className={inputClassName} type="text" value={businessForm.data.contact_phone} onChange={(event) => businessForm.setData('contact_phone', event.target.value)} />
                                    <ErrorText message={businessForm.errors.contact_phone} />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Business email</label>
                                    <input className={inputClassName} type="email" value={businessForm.data.business_email} onChange={(event) => businessForm.setData('business_email', event.target.value)} />
                                    <ErrorText message={businessForm.errors.business_email} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Service hours</label>
                                    <input className={inputClassName} type="text" value={businessForm.data.service_hours} onChange={(event) => businessForm.setData('service_hours', event.target.value)} />
                                    <ErrorText message={businessForm.errors.service_hours} />
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end">
                                <button className="rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-70" disabled={businessForm.processing} type="submit">
                                    {businessForm.processing ? 'Saving business...' : 'Save business'}
                                </button>
                            </div>
                        </form>
                    </Shell>
                ) : null}

                {activeTab === 'delivery' ? (
                    <Shell
                        title="Delivery zones"
                        description="Use a compact zone list instead of a long settings page. Add or remove areas directly here."
                        aside={
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Coverage</p>
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl bg-slate-50 px-4 py-4 text-center">
                                        <p className="text-2xl font-extrabold text-slate-900">{deliveryForm.data.delivery_zones.length}</p>
                                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Zones</p>
                                    </div>
                                    <div className="rounded-2xl bg-slate-50 px-4 py-4 text-center">
                                        <p className="text-2xl font-extrabold text-slate-900">{deliveryForm.data.delivery_zones.filter((zone) => zone.free_delivery).length}</p>
                                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Free</p>
                                    </div>
                                </div>
                            </div>
                        }
                    >
                        <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={saveDelivery}>
                            <div className="space-y-4">
                                {deliveryForm.data.delivery_zones.map((zone, index) => (
                                    <div key={`zone-${index}`} className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">Zone {index + 1}</p>
                                                <p className="mt-1 text-xs text-slate-500">Name, description, and delivery rule.</p>
                                            </div>
                                            <button
                                                className="rounded-2xl border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                                                type="button"
                                                onClick={() => deliveryForm.setData('delivery_zones', deliveryForm.data.delivery_zones.filter((_, zoneIndex) => zoneIndex !== index))}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_180px]">
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Zone name</label>
                                                <input className={inputClassName} type="text" value={zone.name} onChange={(event) => setZoneValue(index, 'name', event.target.value)} />
                                                <ErrorText message={deliveryForm.errors[`delivery_zones.${index}.name`]} />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Description</label>
                                                <input className={inputClassName} type="text" value={zone.description} onChange={(event) => setZoneValue(index, 'description', event.target.value)} />
                                                <ErrorText message={deliveryForm.errors[`delivery_zones.${index}.description`]} />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Free delivery</label>
                                                <label className="mt-2 flex min-h-[52px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                                                    <input className={checkboxClassName} type="checkbox" checked={!!zone.free_delivery} onChange={(event) => setZoneValue(index, 'free_delivery', event.target.checked)} />
                                                    Enabled
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                                <button className="rounded-2xl border border-dashed border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-primary hover:text-slate-900" type="button" onClick={() => deliveryForm.setData('delivery_zones', [...deliveryForm.data.delivery_zones, emptyZone()])}>
                                    Add zone
                                </button>
                                <button className="rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-70" disabled={deliveryForm.processing} type="submit">
                                    {deliveryForm.processing ? 'Saving zones...' : 'Save zones'}
                                </button>
                            </div>
                        </form>
                    </Shell>
                ) : null}

                {activeTab === 'payments' ? (
                    <Shell
                        title="Payment settings"
                        description="Keep checkout options direct: turn methods on or off and add one short note for the team."
                        aside={
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Method status</p>
                                <div className="mt-4 space-y-3">
                                    <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                                        <span className="text-slate-500">Cash on delivery</span>
                                        <span className="font-semibold text-slate-900">{paymentForm.data.cash_on_delivery_enabled ? 'Enabled' : 'Disabled'}</span>
                                    </div>
                                    <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                                        <span className="text-slate-500">Online payment</span>
                                        <span className="font-semibold text-slate-900">{paymentForm.data.online_payment_enabled ? 'Enabled' : 'Disabled'}</span>
                                    </div>
                                </div>
                            </div>
                        }
                    >
                        <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={savePayments}>
                            <div className="space-y-4">
                                <label className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4">
                                    <input className={`${checkboxClassName} mt-1`} type="checkbox" checked={paymentForm.data.cash_on_delivery_enabled} onChange={(event) => paymentForm.setData('cash_on_delivery_enabled', event.target.checked)} />
                                    <div>
                                        <p className="font-bold text-slate-900">Cash on delivery</p>
                                        <p className="mt-1 text-sm text-slate-500">Allow customers to pay when they receive their order.</p>
                                    </div>
                                </label>
                                <label className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4">
                                    <input className={`${checkboxClassName} mt-1`} type="checkbox" checked={paymentForm.data.online_payment_enabled} onChange={(event) => paymentForm.setData('online_payment_enabled', event.target.checked)} />
                                    <div>
                                        <p className="font-bold text-slate-900">Online payment</p>
                                        <p className="mt-1 text-sm text-slate-500">Enable gateway-based checkout when keys are configured.</p>
                                    </div>
                                </label>
                            </div>
                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Gateway label</label>
                                    <input className={inputClassName} type="text" value={paymentForm.data.online_payment_label} onChange={(event) => paymentForm.setData('online_payment_label', event.target.value)} />
                                    <ErrorText message={paymentForm.errors.online_payment_label} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Operations note</label>
                                    <textarea className={textAreaClassName} rows="4" value={paymentForm.data.online_payment_notes} onChange={(event) => paymentForm.setData('online_payment_notes', event.target.value)} />
                                    <ErrorText message={paymentForm.errors.online_payment_notes} />
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end">
                                <button className="rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition hover:bg-primary/90 disabled:opacity-70" disabled={paymentForm.processing} type="submit">
                                    {paymentForm.processing ? 'Saving payments...' : 'Save payment settings'}
                                </button>
                            </div>
                        </form>
                    </Shell>
                ) : null}
            </AdminLayout>
        </>
    );
}
