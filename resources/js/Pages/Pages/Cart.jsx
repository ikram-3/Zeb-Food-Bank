import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';
import { getCartItems, removeCartItem, saveCartItems, updateCartItemQuantity } from '@/utils/cartStore';

const steps = [
    { step: 1, badge: '01', title: 'Select Products', text: 'Confirm the selected products and quantities.' },
    { step: 2, badge: '02', title: 'Enter Details', text: 'Add customer and delivery information.' },
    { step: 3, badge: '03', title: 'Review Summary', text: 'Check totals, payment, and place the order.' },
];

const money = (value) => `Rs. ${Number(value || 0).toFixed(2)}`;

export default function Cart({ auth }) {
    const [items, setItems] = useState([]);
    const [currentStep, setCurrentStep] = useState(1);
    const [stepNotice, setStepNotice] = useState('');
    const { data, setData, post, processing, errors } = useForm({
        customer_name: auth?.user?.name || '',
        customer_email: auth?.user?.email || '',
        customer_phone: auth?.user?.phone || '',
        delivery_address: '',
        notes: '',
        payment_method: 'cash_on_delivery',
        donation_amount: 0,
        items: [],
    });

    const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0), [items]);
    const donationAmount = Number(data.donation_amount || 0);
    const total = subtotal + donationAmount;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    useEffect(() => {
        syncItems(getCartItems());
    }, []);

    useEffect(() => {
        if (errors.customer_name || errors.customer_email || errors.customer_phone || errors.delivery_address) {
            setCurrentStep(2);
        }
        if (errors.payment_method || errors.items) {
            setCurrentStep(3);
        }
    }, [errors]);

    const syncItems = (nextItems) => {
        setItems(nextItems);
        saveCartItems(nextItems);
        setData(
            'items',
            nextItems.map((item) => ({
                name: item.name,
                quantity: item.quantity,
                unit_price: item.unit_price,
            }))
        );
    };

    const adjustQuantity = (itemId, change) => {
        const target = items.find((item) => item.id === itemId);
        if (!target) return;
        syncItems(updateCartItemQuantity(itemId, target.quantity + change));
    };

    const removeItem = (itemId) => {
        syncItems(removeCartItem(itemId));
    };

    const validateDetails = () => {
        if (!data.customer_name.trim()) return 'Enter the customer name before continuing.';
        if (!data.customer_email.trim()) return 'Enter the customer email before continuing.';
        if (!data.customer_phone.trim()) return 'Enter the customer phone number before continuing.';
        if (!data.delivery_address.trim()) return 'Enter the delivery address before continuing.';
        return null;
    };

    const moveToStep = (step) => {
        if (step === 1) {
            setCurrentStep(1);
            setStepNotice('');
            return;
        }
        if (!items.length) {
            setCurrentStep(1);
            setStepNotice('Select at least one product before continuing.');
            return;
        }
        if (step === 2) {
            setCurrentStep(2);
            setStepNotice('');
            return;
        }
        const detailsError = validateDetails();
        if (detailsError) {
            setCurrentStep(2);
            setStepNotice(detailsError);
            return;
        }
        setCurrentStep(3);
        setStepNotice('');
    };

    const submit = (event) => {
        event.preventDefault();
        if (!items.length) {
            setCurrentStep(1);
            setStepNotice('Select at least one product before completing the order.');
            return;
        }
        const detailsError = validateDetails();
        if (detailsError) {
            setCurrentStep(2);
            setStepNotice(detailsError);
            return;
        }
        setCurrentStep(3);
        setStepNotice('');
        post(route('orders.store'), { preserveScroll: true });
    };

    return (
        <>
            <Head title="Checkout - Zeb Food Bank" />
            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header active="Product" auth={auth} />
                <main className="px-4 py-10 lg:px-20 xl:px-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 rounded-[2rem] border border-primary/20 bg-gradient-to-r from-primary/20 via-white to-white p-8 shadow-sm">
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Three Step Checkout</p>
                                    <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Select products, enter details, and confirm the order</h1>
                                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                                        The checkout is now guided in three clear stages so the customer moves from product selection to details and then the final summary.
                                    </p>
                                </div>
                                <Link className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:border-primary/40" href={route('order.now')}>
                                    <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                                    Add More Products
                                </Link>
                            </div>
                        </div>

                        <div className="mb-8 grid gap-4 lg:grid-cols-3">
                            {steps.map((step) => {
                                const isActive = currentStep === step.step;
                                const isDone = currentStep > step.step;
                                return (
                                    <button
                                        key={step.step}
                                        type="button"
                                        onClick={() => moveToStep(step.step)}
                                        className={`rounded-[1.5rem] border p-5 text-left shadow-sm transition ${isActive ? 'border-primary bg-primary/10' : isDone ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white'}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-extrabold ${isActive ? 'bg-primary text-slate-900' : isDone ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-700'}`}>
                                                {isDone ? <span className="material-symbols-outlined text-[20px]">check</span> : step.badge}
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-slate-900">{step.title}</p>
                                                <p className="mt-1 text-sm leading-6 text-slate-500">{step.text}</p>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {stepNotice ? <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-medium text-amber-800">{stepNotice}</div> : null}

                        <form onSubmit={submit}>
                            {currentStep === 1 ? (
                                <div className="grid gap-8 xl:grid-cols-[minmax(0,1.45fr)_360px]">
                                    <section className="rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                                        <div className="border-b border-slate-100 px-6 py-5">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Step 1</p>
                                            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">Select Products</h2>
                                            <p className="mt-1 text-sm text-slate-500">Review the selected products and quantities before moving forward.</p>
                                        </div>
                                        <div className="p-6">
                                            {items.length ? <div className="space-y-4">{items.map((item) => (
                                                    <div key={item.id} className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center">
                                                        <div className="h-24 w-full shrink-0 overflow-hidden rounded-2xl bg-slate-100 sm:w-28"><img alt={item.name} className="h-full w-full object-cover" src={item.image} /></div>
                                                        <div className="flex min-w-0 flex-1 flex-col">
                                                            <div className="flex items-start justify-between gap-3"><div><h3 className="text-lg font-bold text-slate-900">{item.name}</h3><p className="mt-1 text-sm text-slate-500">{item.description}</p></div><button className="rounded-full p-2 text-slate-400 transition hover:bg-white hover:text-rose-500" type="button" onClick={() => removeItem(item.id)}><span className="material-symbols-outlined">delete</span></button></div>
                                                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                                                <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-1.5"><button className="text-xl font-bold text-slate-600 hover:text-primary" type="button" onClick={() => adjustQuantity(item.id, -1)}>-</button><span className="w-6 text-center font-bold">{item.quantity}</span><button className="text-xl font-bold text-slate-600 hover:text-primary" type="button" onClick={() => adjustQuantity(item.id, 1)}>+</button></div>
                                                                <div className="text-right"><p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Line Total</p><p className="mt-1 text-lg font-extrabold text-slate-900">{money(item.quantity * item.unit_price)}</p></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-14 text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary"><span className="material-symbols-outlined text-3xl">shopping_cart</span></div><h3 className="mt-5 text-2xl font-extrabold text-slate-900">No products selected yet</h3><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">Start from the product pages, add the items you want, then come back here to complete the order in three simple steps.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800" href={route('order.now')}>Browse Products</Link><Link className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:border-primary/40" href={route('menu.page')}>Open Full Menu</Link></div></div>}
                                        </div>
                                    </section>
                                    <aside className="space-y-6">
                                        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Current Selection</p>
                                            <h3 className="mt-2 text-2xl font-extrabold text-slate-900">{itemCount} item{itemCount === 1 ? '' : 's'} ready</h3>
                                            <div className="mt-6 space-y-3 text-sm"><div className="flex justify-between text-slate-600"><span>Subtotal</span><span className="font-semibold text-slate-900">{money(subtotal)}</span></div><div className="flex justify-between text-slate-600"><span>Delivery</span><span className="font-semibold text-green-600">Free</span></div><div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900"><span>Total so far</span><span>{money(total)}</span></div></div>
                                            <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-bold text-slate-900 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60" type="button" disabled={!items.length} onClick={() => moveToStep(2)}>
                                                Continue to Details
                                                <span className="material-symbols-outlined">arrow_forward</span>
                                            </button>
                                        </section>
                                    </aside>
                                </div>
                            ) : null}
                            {currentStep === 2 ? (
                                <div className="grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_360px]">
                                    <section className="rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                                        <div className="border-b border-slate-100 px-6 py-5">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Step 2</p>
                                            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">Enter Customer Details</h2>
                                            <p className="mt-1 text-sm text-slate-500">Add the customer name, contact information, and delivery address.</p>
                                        </div>
                                        <div className="grid gap-5 p-6 md:grid-cols-2">
                                            <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="customer_name">Full Name</label><input id="customer_name" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" value={data.customer_name} onChange={(event) => setData('customer_name', event.target.value)} />{errors.customer_name ? <p className="mt-1 text-xs text-red-500">{errors.customer_name}</p> : null}</div>
                                            <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="customer_email">Email Address</label><input id="customer_email" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" type="email" value={data.customer_email} onChange={(event) => setData('customer_email', event.target.value)} />{errors.customer_email ? <p className="mt-1 text-xs text-red-500">{errors.customer_email}</p> : null}</div>
                                            <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="customer_phone">Phone Number</label><input id="customer_phone" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" value={data.customer_phone} onChange={(event) => setData('customer_phone', event.target.value)} />{errors.customer_phone ? <p className="mt-1 text-xs text-red-500">{errors.customer_phone}</p> : null}</div>
                                            <div className="md:col-span-2"><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="delivery_address">Delivery Address</label><textarea id="delivery_address" className="w-full rounded-[1.25rem] border border-slate-200 bg-slate-50 px-4 py-4 focus:border-primary focus:ring-primary" rows="4" value={data.delivery_address} onChange={(event) => setData('delivery_address', event.target.value)} placeholder="House number, street, area, city, and any nearby landmark" />{errors.delivery_address ? <p className="mt-1 text-xs text-red-500">{errors.delivery_address}</p> : null}</div>
                                            <div className="md:col-span-2"><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="notes">Order Notes</label><textarea id="notes" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" rows="3" value={data.notes} onChange={(event) => setData('notes', event.target.value)} placeholder="Special instructions, landmarks, or delivery notes" /></div>
                                        </div>
                                    </section>
                                    <aside className="space-y-6">
                                        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Order Snapshot</p>
                                            <h3 className="mt-2 text-2xl font-extrabold text-slate-900">Customer details step</h3>
                                            <div className="mt-5 space-y-3 text-sm text-slate-600"><div className="flex justify-between"><span>Items</span><span className="font-semibold text-slate-900">{itemCount}</span></div><div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-slate-900">{money(subtotal)}</span></div><div className="flex justify-between"><span>Donation</span><span className="font-semibold text-slate-900">{money(donationAmount)}</span></div></div>
                                            <div className="mt-8 flex flex-col gap-3"><button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-bold text-slate-900 transition hover:bg-primary/90" type="button" onClick={() => moveToStep(3)}>Continue to Summary<span className="material-symbols-outlined">arrow_forward</span></button><button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-4 font-bold text-slate-900 transition hover:border-primary/35" type="button" onClick={() => moveToStep(1)}><span className="material-symbols-outlined">arrow_back</span>Back to Products</button></div>
                                        </section>
                                    </aside>
                                </div>
                            ) : null}

                            {currentStep === 3 ? (
                                <div className="grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_400px]">
                                    <section className="space-y-8">
                                        <section className="rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                                            <div className="border-b border-slate-100 px-6 py-5"><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Step 3</p><h2 className="mt-2 text-2xl font-extrabold text-slate-900">Review Order Summary</h2><p className="mt-1 text-sm text-slate-500">Confirm the final order details before placing the order.</p></div>
                                            <div className="divide-y divide-slate-100 px-6">{items.map((item) => (
                                                    <div key={item.id} className="flex items-center justify-between gap-4 py-4">
                                                        <div className="flex items-center gap-4">
                                                            <div className="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100"><img alt={item.name} className="h-full w-full object-cover" src={item.image} /></div>
                                                            <div><p className="font-bold text-slate-900">{item.name}</p><p className="mt-1 text-sm text-slate-500">{item.quantity} x {money(item.unit_price)}</p></div>
                                                        </div>
                                                        <p className="font-extrabold text-slate-900">{money(item.quantity * item.unit_price)}</p>
                                                    </div>
                                                ))}</div>
                                        </section>
                                        <section className="grid gap-6 lg:grid-cols-2">
                                            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-extrabold text-slate-900">Customer Details</h3><div className="mt-5 space-y-4 text-sm text-slate-600"><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Full Name</p><p className="mt-1 font-semibold text-slate-900">{data.customer_name}</p></div><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Email</p><p className="mt-1 font-semibold text-slate-900">{data.customer_email}</p></div><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Phone</p><p className="mt-1 font-semibold text-slate-900">{data.customer_phone}</p></div><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Address</p><p className="mt-1 font-semibold text-slate-900">{data.delivery_address}</p></div>{data.notes ? <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Notes</p><p className="mt-1 font-semibold text-slate-900">{data.notes}</p></div> : null}</div></div>
                                            <div className="rounded-[2rem] border border-primary/25 bg-primary/10 p-6 shadow-sm"><h3 className="text-xl font-extrabold text-slate-900">Payment Method</h3><div className="mt-5 flex flex-col gap-3"><label className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${data.payment_method === 'cash_on_delivery' ? 'border-primary bg-white' : 'border-white/60 bg-white/70'}`}><input checked={data.payment_method === 'cash_on_delivery'} className="h-4 w-4 text-primary focus:ring-primary" name="payment" type="radio" onChange={() => setData('payment_method', 'cash_on_delivery')} /><div className="flex flex-col"><span className="text-sm font-bold">Cash on Delivery</span><span className="text-xs text-slate-500">Pay when your food arrives</span></div><span className="material-symbols-outlined ml-auto text-primary">payments</span></label><label className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${data.payment_method === 'online_payment' ? 'border-primary bg-white' : 'border-white/60 bg-white/70'}`}><input checked={data.payment_method === 'online_payment'} className="h-4 w-4 text-primary focus:ring-primary" name="payment" type="radio" onChange={() => setData('payment_method', 'online_payment')} /><div className="flex flex-col"><span className="text-sm font-bold">Online Payment</span><span className="text-xs text-slate-500">Card, bank transfer, JazzCash or EasyPaisa</span></div><span className="material-symbols-outlined ml-auto text-slate-400">credit_card</span></label></div>{errors.payment_method ? <p className="mt-2 text-xs text-red-500">{errors.payment_method}</p> : null}<div className="mt-6"><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="donation_amount">Add Donation</label><input id="donation_amount" className="w-full rounded-xl border border-white/70 bg-white px-4 py-3 focus:border-primary focus:ring-primary" min="0" step="10" type="number" value={data.donation_amount} onChange={(event) => setData('donation_amount', event.target.value)} /><button className="mt-3 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800" type="button" onClick={() => setData('donation_amount', 50)}>Add Rs. 50 donation</button></div></div>
                                        </section>
                                    </section>
                                    <aside className="space-y-6"><section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-extrabold text-slate-900">Final Summary</h3><div className="mt-5 space-y-3 text-sm"><div className="flex justify-between text-slate-600"><span>Subtotal</span><span className="font-semibold text-slate-900">{money(subtotal)}</span></div><div className="flex justify-between text-slate-600"><div className="flex flex-col"><span>Delivery Fee</span><span className="text-[10px] font-bold uppercase tracking-wider text-green-600">Free for Mingora, Islampur, Marghazar</span></div><span className="font-semibold text-green-600">Rs. 0.00</span></div><div className="flex justify-between text-slate-600"><span>Donation</span><span className="font-semibold text-slate-900">{money(donationAmount)}</span></div><div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900"><span>Total</span><span>{money(total)}</span></div></div><div className="mt-8 flex flex-col gap-3"><button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-bold text-slate-900 transition-transform hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60" disabled={processing || items.length === 0} type="submit">{processing ? 'Processing Order...' : 'Complete Order'}<span className="material-symbols-outlined">check_circle</span></button><button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-4 font-bold text-slate-900 transition hover:border-primary/35" type="button" onClick={() => moveToStep(2)}><span className="material-symbols-outlined">arrow_back</span>Back to Details</button></div><p className="mt-4 text-center text-xs text-slate-400">After the order is placed, the customer will see a success page with the order ID and receive the same summary by email.</p></section></aside>
                                </div>
                            ) : null}
                        </form>
                    </div>
                </main>
                <Footer auth={auth} />
            </div>
        </>
    );
}

