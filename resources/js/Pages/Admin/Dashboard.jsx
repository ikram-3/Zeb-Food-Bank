import React, { useMemo, useState } from 'react';
import { Head, usePage } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

const defaultStats = [
    {
        icon: 'shopping_bag',
        iconClass: 'bg-blue-100 text-blue-600',
        trendClass: 'text-emerald-500',
        trendIcon: 'trending_up',
        trend: '+Live',
        label: 'Total Orders',
        value: '0',
    },
    {
        icon: 'payments',
        iconClass: 'bg-emerald-100 text-emerald-600',
        trendClass: 'text-emerald-500',
        trendIcon: 'trending_up',
        trend: '+Live',
        label: 'Revenue',
        value: 'Rs. 0',
    },
    {
        icon: 'inventory',
        iconClass: 'bg-amber-100 text-amber-600',
        trendClass: 'text-slate-500',
        trendIcon: 'inventory',
        trend: '0',
        label: 'Active Products',
        value: '0',
    },
];

function formatLabel(value) {
    if (!value) {
        return 'Unknown';
    }

    return value
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (character) => character.toUpperCase());
}

function statusTone(status) {
    const normalized = (status || '').toLowerCase();

    switch (normalized) {
        case 'completed':
        case 'delivered':
            return 'bg-emerald-100 text-emerald-700';
        case 'preparing':
        case 'processing':
            return 'bg-blue-100 text-blue-700';
        case 'pending':
            return 'bg-amber-100 text-amber-700';
        case 'cancelled':
            return 'bg-rose-100 text-rose-700';
        default:
            return 'bg-slate-100 text-slate-700';
    }
}

function paymentTone(status) {
    const normalized = (status || '').toLowerCase();

    switch (normalized) {
        case 'paid':
            return 'bg-emerald-100 text-emerald-700';
        case 'pending':
            return 'bg-amber-100 text-amber-700';
        case 'failed':
            return 'bg-rose-100 text-rose-700';
        default:
            return 'bg-slate-100 text-slate-700';
    }
}

export default function AdminDashboard({
    stats = defaultStats,
    products = [],
    recentOrders = [],
    catalogSnapshot = [],
}) {
    const { adminNotifications } = usePage().props;
    const [search, setSearch] = useState('');
    const notificationItems = adminNotifications?.items || [];
    const normalizedSearch = search.trim().toLowerCase();

    const visibleNotifications = useMemo(() => {
        if (!normalizedSearch) {
            return notificationItems;
        }

        return notificationItems.filter((item) => {
            const haystack = `${item.title} ${item.message} ${item.cta || ''}`.toLowerCase();
            return haystack.includes(normalizedSearch);
        });
    }, [normalizedSearch, notificationItems]);

    const visibleOrders = useMemo(() => {
        if (!normalizedSearch) {
            return recentOrders;
        }

        return recentOrders.filter((order) => {
            const haystack = `${order.order_number} ${order.customer_name || ''} ${order.status} ${order.payment_status} ${order.total}`.toLowerCase();
            return haystack.includes(normalizedSearch);
        });
    }, [normalizedSearch, recentOrders]);

    const visibleProducts = useMemo(() => {
        if (!normalizedSearch) {
            return products;
        }

        return products.filter((product) => {
            const haystack = `${product.name} ${product.category} ${product.description || ''} ${product.price_label}`.toLowerCase();
            return haystack.includes(normalizedSearch);
        });
    }, [normalizedSearch, products]);

    const visibleCatalogSnapshot = useMemo(() => {
        if (!normalizedSearch) {
            return catalogSnapshot;
        }

        return catalogSnapshot.filter((item) => {
            const haystack = `${item.label} ${item.description} ${item.value}`.toLowerCase();
            return haystack.includes(normalizedSearch);
        });
    }, [catalogSnapshot, normalizedSearch]);

    const operationalHighlights = [
        {
            label: 'Open Alerts',
            value: notificationItems.length,
            note: notificationItems.length > 0 ? 'Needs review from the operations side.' : 'All critical checks are clear.',
        },
        {
            label: 'Recent Orders Tracked',
            value: recentOrders.length,
            note: 'Latest orders flowing into the dashboard feed.',
        },
        {
            label: 'Catalog Signals',
            value: catalogSnapshot.length,
            note: 'Product visibility, featured items, and stock posture.',
        },
    ];

    const searchResultCount =
        visibleNotifications.length +
        visibleOrders.length +
        visibleProducts.length +
        visibleCatalogSnapshot.length;

    return (
        <>
            <Head title="Admin Dashboard" />
            <AdminLayout
                title="Dashboard"
                subtitle="Operational overview for orders, catalog health, and live attention items."
                searchPlaceholder="Search alerts, orders, products..."
                searchValue={search}
                onSearchChange={setSearch}
                showSearch
            >
                <div className="space-y-8">
                    <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
                        <div className="grid gap-0 lg:grid-cols-[1.4fr_0.9fr]">
                            <div className="relative overflow-hidden px-6 py-7 sm:px-8">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,217,0,0.22),_transparent_48%),linear-gradient(135deg,_rgba(15,23,42,0.02),_transparent_60%)]" />
                                <div className="relative">
                                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.24em] text-slate-700">
                                        <span className="material-symbols-outlined text-base">monitoring</span>
                                        Operations Briefing
                                    </div>
                                    <h3 className="max-w-2xl text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[2rem]">
                                        Admin performance is easier to manage when the dashboard shows signal instead of shortcuts.
                                    </h3>
                                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                                        This view focuses on what needs attention right now: live alerts, the latest order flow, and the health of the public catalog. Navigation remains in the sidebar, not inside the dashboard body.
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-3">
                                        {operationalHighlights.map((item) => (
                                            <div
                                                key={item.label}
                                                className="min-w-[160px] rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 backdrop-blur"
                                            >
                                                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                                                <p className="mt-2 text-2xl font-black text-slate-900">{item.value}</p>
                                                <p className="mt-1 text-xs leading-5 text-slate-500">{item.note}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-slate-100 bg-slate-950 px-6 py-7 text-white lg:border-l lg:border-t-0">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-2xl bg-white/10 p-2.5">
                                        <span className="material-symbols-outlined text-primary">bolt</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold tracking-wide">Service Posture</p>
                                        <p className="text-xs text-slate-400">Live reading from current admin data</p>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-4">
                                    {stats.map((stat) => (
                                        <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="flex items-center gap-3">
                                                    <div className={`rounded-2xl p-2.5 ${stat.iconClass}`}>
                                                        <span className="material-symbols-outlined">{stat.icon}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
                                                        <p className="mt-1 text-xl font-black text-white">{stat.value}</p>
                                                    </div>
                                                </div>
                                                <span className={`flex items-center gap-1 text-xs font-bold ${stat.trendClass}`}>
                                                    <span className="material-symbols-outlined text-sm">{stat.trendIcon}</span>
                                                    {stat.trend}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {normalizedSearch ? (
                                    <div className="mt-5 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-slate-100">
                                        Search matched <span className="font-bold text-primary">{searchResultCount}</span> dashboard records.
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </section>

                    <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
                        <section className="rounded-[26px] border border-slate-200 bg-white shadow-sm">
                            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Attention Needed</h3>
                                    <p className="mt-1 text-sm text-slate-500">Operational items generated from orders, stock, and catalog visibility.</p>
                                </div>
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                                    {visibleNotifications.length} Items
                                </span>
                            </div>

                            <div className="grid gap-4 p-6 md:grid-cols-2">
                                {visibleNotifications.length > 0 ? (
                                    visibleNotifications.map((item) => (
                                        <div
                                            key={item.id}
                                            className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-5 py-5"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="rounded-2xl bg-primary/15 p-2.5 text-slate-900">
                                                    <span className="material-symbols-outlined">{item.icon}</span>
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-slate-900">{item.title}</p>
                                                    <p className="mt-1 text-sm leading-6 text-slate-500">{item.message}</p>
                                                    {item.cta ? (
                                                        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">{item.cta}</p>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center text-sm font-medium text-slate-500 md:col-span-2">
                                        No dashboard alerts right now. Operations are currently stable.
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="rounded-[26px] border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-6 py-5">
                                <h3 className="text-lg font-bold text-slate-900">Catalog Health</h3>
                                <p className="mt-1 text-sm text-slate-500">A tighter read on product visibility, featured items, and stock pressure.</p>
                            </div>

                            <div className="space-y-4 p-6">
                                {visibleCatalogSnapshot.map((item) => (
                                    <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-5">
                                        <div className="flex items-start gap-4">
                                            <div className={`rounded-2xl p-3 ${item.tone}`}>
                                                <span className="material-symbols-outlined">{item.icon}</span>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                                                <p className="mt-2 text-2xl font-black text-slate-900">{item.value}</p>
                                                <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {visibleCatalogSnapshot.length === 0 ? (
                                    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center text-sm font-medium text-slate-500">
                                        No catalog snapshot matches the current search.
                                    </div>
                                ) : null}
                            </div>
                        </section>
                    </div>

                    <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
                        <section className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-6 py-5">
                                <h3 className="text-lg font-bold text-slate-900">Recent Orders</h3>
                                <p className="mt-1 text-sm text-slate-500">Latest transactions entering the system, shown without turning the dashboard into an order queue.</p>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[720px] text-left">
                                    <thead className="bg-slate-50/80">
                                        <tr className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                            <th className="px-6 py-4">Order</th>
                                            <th className="px-6 py-4">Customer</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4">Payment</th>
                                            <th className="px-6 py-4">Total</th>
                                            <th className="px-6 py-4">Placed</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {visibleOrders.map((order) => (
                                            <tr key={order.id} className="hover:bg-slate-50/70">
                                                <td className="px-6 py-4">
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900">{order.order_number}</p>
                                                        <p className="mt-1 text-xs text-slate-500">Operational record</p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                                    {order.customer_name || 'Walk-in / Guest'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${statusTone(order.status)}`}>
                                                        {formatLabel(order.status)}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${paymentTone(order.payment_status)}`}>
                                                        {formatLabel(order.payment_status)}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-bold text-slate-900">{order.total}</td>
                                                <td className="px-6 py-4 text-sm text-slate-500">{order.placed_at}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {visibleOrders.length === 0 ? (
                                <div className="px-6 py-10 text-center text-sm font-medium text-slate-500">
                                    No recent orders match the current search.
                                </div>
                            ) : null}
                        </section>

                        <section className="rounded-[26px] border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-6 py-5">
                                <h3 className="text-lg font-bold text-slate-900">Latest Products</h3>
                                <p className="mt-1 text-sm text-slate-500">Recently added items, surfaced as catalog context instead of quick-edit shortcuts.</p>
                            </div>

                            <div className="space-y-4 p-6">
                                {visibleProducts.map((product) => (
                                    <div key={product.id} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                                        <div className="flex items-start gap-4">
                                            <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                                                {product.image_url ? (
                                                    <img alt={product.name} className="h-full w-full object-cover" src={product.image_url} />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                                                        No Image
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-bold text-slate-900">{product.name}</p>
                                                        <p className="mt-1 text-sm text-slate-500">{product.category}</p>
                                                    </div>
                                                    <p className="text-sm font-black text-slate-900">{product.price_label}</p>
                                                </div>

                                                <div className="mt-3 flex flex-wrap gap-2">
                                                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                                        Stock {product.stock}
                                                    </span>
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
                                                            product.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                                                        }`}
                                                    >
                                                        {product.is_active ? 'Visible' : 'Hidden'}
                                                    </span>
                                                    {product.is_featured ? (
                                                        <span className="rounded-full bg-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-900">
                                                            Featured
                                                        </span>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {visibleProducts.length === 0 ? (
                                    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center text-sm font-medium text-slate-500">
                                        No products match the current search.
                                    </div>
                                ) : null}
                            </div>
                        </section>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
