import React, { useEffect } from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';
import { clearCart } from '@/utils/cartStore';

export default function OrderSuccess({ auth, order }) {
    useEffect(() => {
        clearCart();
    }, []);

    return (
        <>
            <Head title="Order Successful - Zeb Food Bank" />

            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header active="Product" auth={auth} />

                <main className="px-4 py-10 lg:px-20 xl:px-28">
                    <div className="mx-auto max-w-5xl">
                        <div className="overflow-hidden rounded-[2rem] border border-primary/20 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
                            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-12 text-white">
                                <div className="absolute right-8 top-8 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-slate-900 shadow-lg shadow-primary/30">
                                    <span className="material-symbols-outlined text-4xl">check_circle</span>
                                </div>
                                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Order Completed</p>
                                <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl">Your order has been placed successfully</h1>
                                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                                    Check your email. We sent a confirmation with your order ID, payment method, and item details to
                                    <span className="ml-1 font-bold text-white">{order.customer_email}</span>.
                                </p>
                            </div>

                            <div className="grid gap-8 px-8 py-8 lg:grid-cols-[minmax(0,1.2fr)_360px]">
                                <div>
                                    <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Order ID</p>
                                            <p className="mt-2 text-lg font-extrabold text-slate-900">{order.order_number}</p>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Status</p>
                                            <p className="mt-2 text-lg font-extrabold text-slate-900">{order.status}</p>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Payment</p>
                                            <p className="mt-2 text-lg font-extrabold text-slate-900">{order.payment_method}</p>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Items</p>
                                            <p className="mt-2 text-lg font-extrabold text-slate-900">{order.items_count}</p>
                                        </div>
                                    </div>

                                    <div className="rounded-[1.75rem] border border-slate-200 bg-white">
                                        <div className="border-b border-slate-100 px-6 py-5">
                                            <h2 className="text-2xl font-extrabold text-slate-900">Order Details</h2>
                                            <p className="mt-1 text-sm text-slate-500">Placed on {order.placed_at}</p>
                                        </div>
                                        <div className="divide-y divide-slate-100 px-6">
                                            {order.items.map((item) => (
                                                <div key={`${item.name}-${item.unit_price}`} className="flex items-center justify-between gap-4 py-4">
                                                    <div>
                                                        <p className="font-bold text-slate-900">{item.name}</p>
                                                        <p className="mt-1 text-sm text-slate-500">
                                                            {item.quantity} x Rs. {item.unit_price}
                                                        </p>
                                                    </div>
                                                    <p className="text-base font-extrabold text-slate-900">Rs. {item.line_total}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                                        <h3 className="text-xl font-extrabold text-slate-900">Delivery Summary</h3>
                                        <div className="mt-5 space-y-4 text-sm text-slate-600">
                                            <div>
                                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Customer</p>
                                                <p className="mt-1 font-semibold text-slate-900">{order.customer_name}</p>
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Phone</p>
                                                <p className="mt-1 font-semibold text-slate-900">{order.customer_phone}</p>
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Address</p>
                                                <p className="mt-1 font-semibold text-slate-900">{order.delivery_address}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                                        <h3 className="text-xl font-extrabold text-slate-900">Payment Summary</h3>
                                        <div className="mt-5 space-y-3 text-sm">
                                            <div className="flex justify-between text-slate-600">
                                                <span>Subtotal</span>
                                                <span className="font-semibold text-slate-900">Rs. {order.subtotal}</span>
                                            </div>
                                            <div className="flex justify-between text-slate-600">
                                                <span>Delivery Fee</span>
                                                <span className="font-semibold text-slate-900">Rs. {order.delivery_fee}</span>
                                            </div>
                                            <div className="flex justify-between text-slate-600">
                                                <span>Donation</span>
                                                <span className="font-semibold text-slate-900">Rs. {order.donation_amount}</span>
                                            </div>
                                            <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900">
                                                <span>Total</span>
                                                <span>Rs. {order.total}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-[1.75rem] border border-primary/20 bg-primary/10 p-6">
                                        <p className="text-sm leading-7 text-slate-700">
                                            We sent your confirmation email with order ID <span className="font-bold text-slate-900">{order.order_number}</span>.
                                            Keep that email for tracking and support.
                                        </p>
                                        <div className="mt-5 flex flex-wrap gap-3">
                                            <Link className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800" href={route('order.now')}>
                                                Order More
                                            </Link>
                                            <Link className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:border-primary/40" href={route('contact.us')}>
                                                Contact Support
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer auth={auth} />
            </div>
        </>
    );
}
