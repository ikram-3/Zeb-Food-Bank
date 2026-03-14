import React, { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

const trendTone = {
    up: 'text-emerald-500',
    down: 'text-rose-500',
    flat: 'text-slate-500',
};

const statusTone = {
    green: 'bg-green-100 text-green-600',
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-yellow-100 text-yellow-700',
    rose: 'bg-rose-100 text-rose-600',
    slate: 'bg-slate-100 text-slate-500',
};

export default function Reports({
    filters = { period: '7d', options: [] },
    metrics = [],
    revenueSeries = { points: [] },
    paymentBreakdown = {},
    topCategories = [],
    highValueOrders = [],
    summary = {},
}) {
    const [search, setSearch] = useState('');
    const donutBackground = `conic-gradient(#ffd900 0 ${paymentBreakdown.online_percentage || 0}%, #0f172a ${paymentBreakdown.online_percentage || 0}% 100%)`;
    const normalizedSearch = search.trim().toLowerCase();

    const visibleTopCategories = useMemo(() => {
        if (!normalizedSearch) {
            return topCategories;
        }

        return topCategories.filter((category) => category.name.toLowerCase().includes(normalizedSearch));
    }, [normalizedSearch, topCategories]);

    const visibleHighValueOrders = useMemo(() => {
        if (!normalizedSearch) {
            return highValueOrders;
        }

        return highValueOrders.filter((order) => {
            const haystack = `${order.customer_name} ${order.items_summary} ${order.status} ${order.order_number} ${order.amount}`.toLowerCase();
            return haystack.includes(normalizedSearch);
        });
    }, [highValueOrders, normalizedSearch]);

    return (
        <>
            <Head title="Sales Analytics" />
            <AdminLayout
                title="Sales Analytics"
                subtitle={`Revenue, customer, and product performance for ${summary.range_label || 'the selected period'}.`}
                searchPlaceholder="Search data, reports, orders..."
                searchValue={search}
                onSearchChange={setSearch}
                showSearch
                headerActions={
                    <Link
                        className="hidden items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:inline-flex"
                        href={route('admin.reports.export', { period: filters.period })}
                    >
                        <span className="material-symbols-outlined text-lg">download</span>
                        Export Report
                    </Link>
                }
            >
                <div className="space-y-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                            {filters.options.map((option) => (
                                <Link
                                    key={option.key}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                                        filters.period === option.key
                                            ? 'bg-primary text-slate-900 shadow-sm'
                                            : 'border border-slate-200 bg-white text-slate-700 hover:border-primary'
                                    }`}
                                    href={route('admin.reports', { period: option.key })}
                                >
                                    {option.label}
                                </Link>
                            ))}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Snapshot</p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                                {summary.category_count || 0} categories, {summary.active_products || 0} active products
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {metrics.map((metric) => (
                            <div key={metric.label} className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className={`flex size-12 items-center justify-center rounded-full ${metric.iconClass}`}>
                                        <span className="material-symbols-outlined">{metric.icon}</span>
                                    </div>
                                    <span className={`flex items-center gap-0.5 text-xs font-bold ${trendTone[metric.trend.direction]}`}>
                                        <span className="material-symbols-outlined text-sm">
                                            {metric.trend.direction === 'down' ? 'trending_down' : metric.trend.direction === 'up' ? 'trending_up' : 'trending_flat'}
                                        </span>
                                        {metric.trend.label}
                                    </span>
                                </div>
                                <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                                <h3 className="mt-1 text-2xl font-bold text-slate-900">{metric.value}</h3>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
                        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900">Revenue Over Time</h4>
                                    <p className="text-sm text-slate-500">Dynamic sales view based on the selected reporting window.</p>
                                </div>
                                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">
                                    {filters.period === 'today' ? 'Today' : filters.period === '30d' ? '30 Days' : '7 Days'}
                                </span>
                            </div>

                            <div className="flex h-[320px] items-end gap-3 px-2">
                                {revenueSeries.points.map((point) => (
                                    <div key={point.label} className="flex flex-1 flex-col items-center gap-3">
                                        <div
                                            className="w-full rounded-t-2xl bg-gradient-to-t from-amber-300 to-primary transition-all"
                                            style={{ height: `${point.height}%` }}
                                            title={`${point.label}: ${point.formatted}`}
                                        />
                                        <span className="text-xs font-semibold text-slate-500">{point.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                            <h4 className="text-lg font-bold text-slate-900">Payment Methods</h4>
                            <div className="mb-8 mt-6 flex justify-center">
                                <div className="relative flex size-48 items-center justify-center rounded-full" style={{ background: donutBackground }}>
                                    <div className="flex size-36 flex-col items-center justify-center rounded-full bg-white">
                                        <span className="text-2xl font-bold text-slate-900">{paymentBreakdown.online_percentage || 0}%</span>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="size-3 rounded-full bg-primary" />
                                        <span className="text-sm font-medium text-slate-700">Online Payments</span>
                                    </div>
                                    <span className="text-sm font-bold text-slate-900">{`Rs. ${Number(paymentBreakdown.online_amount || 0).toLocaleString()}`}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="size-3 rounded-full bg-slate-900" />
                                        <span className="text-sm font-medium text-slate-700">Cash on Delivery</span>
                                    </div>
                                    <span className="text-sm font-bold text-slate-900">{`Rs. ${Number(paymentBreakdown.cash_amount || 0).toLocaleString()}`}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(320px,1fr)_minmax(0,2fr)]">
                        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                            <h4 className="mb-6 text-lg font-bold text-slate-900">Top Categories</h4>
                            <div className="space-y-6">
                                {visibleTopCategories.length > 0 ? (
                                    visibleTopCategories.map((category) => (
                                        <div key={category.name} className="space-y-2">
                                            <div className="flex justify-between text-sm font-medium">
                                                <span className="text-slate-700">{category.name}</span>
                                                <span className="font-bold text-slate-900">{category.share}%</span>
                                            </div>
                                            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                                <div className="h-full rounded-full bg-primary" style={{ width: `${category.share}%` }} />
                                            </div>
                                            <p className="text-xs text-slate-400">{category.quantity} items sold</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm font-medium text-slate-500">
                                        No category sales data is available for this period.
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900">Recent High-Value Orders</h4>
                                    <p className="text-sm text-slate-500">Most valuable orders in the current reporting window.</p>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="border-b border-slate-100">
                                        <tr className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                            <th className="pb-3 pl-2">Customer</th>
                                            <th className="pb-3">Items</th>
                                            <th className="pb-3">Status</th>
                                            <th className="pb-3">Amount</th>
                                            <th className="pb-3 text-right pr-2">Order</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {visibleHighValueOrders.length > 0 ? (
                                            visibleHighValueOrders.map((order) => (
                                                <tr key={order.id} className="transition-colors hover:bg-slate-50/50">
                                                    <td className="py-4 pl-2">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex size-8 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700">
                                                                {order.avatar_seed}
                                                            </div>
                                                            <span className="text-sm font-bold text-slate-900">{order.customer_name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 text-sm text-slate-500">{order.items_summary}</td>
                                                    <td className="py-4">
                                                        <span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${statusTone[order.status_tone]}`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 text-sm font-bold text-slate-900">{order.amount}</td>
                                                    <td className="py-4 pr-2 text-right text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                                                        {order.order_number}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td className="py-8 text-center text-sm font-medium text-slate-500" colSpan="5">
                                                    No orders found for the selected period.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
