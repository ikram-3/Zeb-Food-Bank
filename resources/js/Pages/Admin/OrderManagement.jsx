import React, { useMemo, useState } from 'react';
import { Head, usePage } from '@inertiajs/inertia-react';
import { Inertia } from '@inertiajs/inertia';
import AdminLayout from '@/Layouts/AdminLayout';
import { printTransactionReceipt } from '@/utils/printReceipt';

const statusClasses = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-blue-100 text-blue-700',
    completed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-rose-100 text-rose-700',
};

const paymentClasses = {
    pending: 'bg-slate-100 text-slate-700',
    paid: 'bg-emerald-100 text-emerald-700',
    failed: 'bg-rose-100 text-rose-700',
    refunded: 'bg-violet-100 text-violet-700',
};

export default function OrderManagement({ orders = [] }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState('');
    const [drafts, setDrafts] = useState(() =>
        orders.reduce((carry, order) => {
            carry[order.id] = {
                status: order.status,
                payment_status: order.payment_status,
            };
            return carry;
        }, {})
    );
    const [savingId, setSavingId] = useState(null);

    const stats = useMemo(
        () => ({
            total: orders.length,
            pending: orders.filter((order) => order.status === 'pending').length,
            completed: orders.filter((order) => order.status === 'completed').length,
            paid: orders.filter((order) => order.payment_status === 'paid').length,
        }),
        [orders]
    );

    const filteredOrders = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return orders;
        }

        return orders.filter((order) => {
            const haystack = `${order.order_number} ${order.customer_name} ${order.customer_email} ${order.customer_phone || ''} ${order.payment_method} ${order.status} ${order.payment_status}`.toLowerCase();
            return haystack.includes(query);
        });
    }, [orders, search]);

    const updateDraft = (orderId, field, value) => {
        setDrafts((current) => ({
            ...current,
            [orderId]: {
                ...current[orderId],
                [field]: value,
            },
        }));
    };

    const saveOrder = (orderId) => {
        setSavingId(orderId);
        Inertia.put(route('admin.orders.update', orderId), drafts[orderId], {
            preserveScroll: true,
            onFinish: () => setSavingId(null),
        });
    };

    return (
        <>
            <Head title="Order Management" />
            <AdminLayout
                title="Order Management"
                subtitle="Track active, paid and completed orders, and trigger customer emails from status changes."
                searchPlaceholder="Search orders..."
                searchValue={search}
                onSearchChange={setSearch}
                showSearch
            >
                <div className="mb-6 grid gap-4 md:grid-cols-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Total Orders</p>
                        <p className="mt-2 text-3xl font-black">{stats.total}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Pending</p>
                        <p className="mt-2 text-3xl font-black text-amber-600">{stats.pending}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Completed</p>
                        <p className="mt-2 text-3xl font-black text-emerald-600">{stats.completed}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Paid</p>
                        <p className="mt-2 text-3xl font-black text-blue-600">{stats.paid}</p>
                    </div>
                </div>

                {flash?.success ? (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        {flash.success}
                    </div>
                ) : null}

                {flash?.error ? (
                    <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                        {flash.error}
                    </div>
                ) : null}

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                                <th className="px-6 py-4 font-semibold">Order</th>
                                <th className="px-6 py-4 font-semibold">Customer</th>
                                <th className="px-6 py-4 font-semibold">Items</th>
                                <th className="px-6 py-4 font-semibold">Total</th>
                                <th className="px-6 py-4 font-semibold">Placed</th>
                                <th className="px-6 py-4 font-semibold">Order Status</th>
                                <th className="px-6 py-4 font-semibold">Payment</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-semibold">{order.order_number}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-slate-800">{order.customer_name}</div>
                                        <div className="text-xs text-slate-500">{order.customer_email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{order.items_count}</td>
                                    <td className="px-6 py-4 font-bold">Rs. {order.total}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{order.placed_at}</td>
                                    <td className="px-6 py-4">
                                        <div className="mb-2">
                                            <span className={`rounded-full px-2 py-1 text-[11px] font-bold ${statusClasses[order.status] || statusClasses.pending}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <select
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                            value={drafts[order.id]?.status || order.status}
                                            onChange={(event) => updateDraft(order.id, 'status', event.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="confirmed">Confirmed</option>
                                            <option value="completed">Completed</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="mb-2">
                                            <span className={`rounded-full px-2 py-1 text-[11px] font-bold ${paymentClasses[order.payment_status] || paymentClasses.pending}`}>
                                                {order.payment_status}
                                            </span>
                                        </div>
                                        <select
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                            value={drafts[order.id]?.payment_status || order.payment_status}
                                            onChange={(event) => updateDraft(order.id, 'payment_status', event.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="paid">Paid</option>
                                            <option value="failed">Failed</option>
                                            <option value="refunded">Refunded</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-primary/35 hover:bg-slate-50"
                                                type="button"
                                                title="Print receipt"
                                                onClick={() => printTransactionReceipt(order.receipt)}
                                            >
                                                <span className="material-symbols-outlined text-[18px]">print</span>
                                            </button>
                                            <button
                                                className="inline-flex size-10 items-center justify-center rounded-xl bg-primary text-slate-900 transition-colors hover:bg-primary/90 disabled:opacity-60"
                                                type="button"
                                                title={savingId === order.id ? 'Saving order' : 'Save changes'}
                                                disabled={savingId === order.id}
                                                onClick={() => saveOrder(order.id)}
                                            >
                                                <span className="material-symbols-outlined text-[18px]">
                                                    {savingId === order.id ? 'progress_activity' : 'save'}
                                                </span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredOrders.length === 0 ? (
                        <div className="p-10 text-center text-slate-500">No matching orders found for the current search.</div>
                    ) : null}
                </div>
            </AdminLayout>
        </>
    );
}
