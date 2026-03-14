
import React, { useEffect, useMemo, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { printTransactionReceipt } from '@/utils/printReceipt';

const money = (value) => `Rs. ${Number(value || 0).toFixed(2)}`;
const steps = [
    { id: 1, title: 'Select Products', note: 'Choose items for the counter sale.' },
    { id: 2, title: 'Optional Details', note: 'Customer information is optional for POS.' },
    { id: 3, title: 'Review and Complete', note: 'Confirm the transaction and prepare the slip.' },
];
const paymentOptions = [
    { value: 'cash', label: 'Cash', icon: 'payments' },
    { value: 'card', label: 'Card', icon: 'credit_card' },
    { value: 'wallet', label: 'Wallet', icon: 'account_balance_wallet' },
];

export default function POSIndex({ products = [], categories = [], stats = {}, recentTransactions = [] }) {
    const { flash } = usePage().props;
    const [step, setStep] = useState(1);
    const [query, setQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [cart, setCart] = useState([]);
    const [receipt, setReceipt] = useState(flash?.pos_transaction || null);
    const { data, setData, post, processing, errors, reset } = useForm({
        customer_name: '',
        customer_phone: '',
        payment_method: 'cash',
        notes: '',
        items: [],
    });

    const lastTransaction = flash?.pos_transaction || null;
    const categoryTabs = ['All', ...categories];

    useEffect(() => {
        setData(
            'items',
            cart.map((item) => ({
                product_id: item.id,
                quantity: item.quantity,
            }))
        );
    }, [cart, setData]);

    useEffect(() => {
        if (!lastTransaction?.order_number) {
            return;
        }

        setReceipt(lastTransaction);
        setCart([]);
        reset();
        setQuery('');
        setActiveCategory('All');
        setStep(4);
    }, [lastTransaction?.order_number]);

    const filteredProducts = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        return products.filter((product) => {
            const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
            const haystack = `${product.name} ${product.category} ${product.description || ''}`.toLowerCase();
            return matchesCategory && (!normalized || haystack.includes(normalized));
        });
    }, [activeCategory, products, query]);

    const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
    const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

    const addToCart = (product) => {
        setCart((current) => {
            const existing = current.find((item) => item.id === product.id);
            if (existing) {
                if (existing.quantity >= Number(product.stock || 0)) {
                    return current;
                }
                return current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
            }
            return [
                ...current,
                {
                    id: product.id,
                    name: product.name,
                    category: product.category,
                    price: Number(product.price || 0),
                    quantity: 1,
                    stock: Number(product.stock || 0),
                    image_url: product.image_url || null,
                },
            ];
        });
    };

    const updateQuantity = (productId, delta) => {
        setCart((current) =>
            current
                .map((item) => {
                    if (item.id !== productId) {
                        return item;
                    }
                    const next = item.quantity + delta;
                    if (next <= 0) {
                        return null;
                    }
                    if (next > item.stock) {
                        return item;
                    }
                    return { ...item, quantity: next };
                })
                .filter(Boolean)
        );
    };

    const removeItem = (productId) => {
        setCart((current) => current.filter((item) => item.id !== productId));
    };

    const clearSale = () => {
        setCart([]);
        if (step !== 4) {
            setStep(1);
        }
    };

    const startNewSale = () => {
        setReceipt(null);
        setCart([]);
        reset();
        setQuery('');
        setActiveCategory('All');
        setStep(1);
    };

    const completeSale = (event) => {
        event.preventDefault();
        if (!cart.length) {
            return;
        }
        post(route('admin.pos.store'), { preserveScroll: true });
    };

    const subtitle = step === 4 ? 'Transaction saved. Print the receipt and move to the next sale.' : steps.find((item) => item.id === step)?.note;

    return (
        <>
            <Head title="POS Counter" />
            <AdminLayout
                title="POS Counter"
                subtitle={subtitle}
                searchPlaceholder="Search POS products..."
                searchValue={query}
                onSearchChange={setQuery}
                showSearch={step === 1}
                contentClassName="p-4 sm:p-6 lg:p-8"
                headerActions={receipt ? <button className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 lg:inline-flex" type="button" onClick={() => printTransactionReceipt(receipt)}>Print Last Receipt</button> : null}
            >
                <div className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        {[
                            { label: 'Active Products', value: stats.products || 0 },
                            { label: 'Categories', value: stats.categories || 0 },
                            { label: 'Transactions Today', value: stats.transactions_today || 0 },
                            { label: 'Revenue Today', value: money(stats.revenue_today || 0) },
                        ].map((card) => (
                            <div key={card.label} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                                <p className="mt-2 text-3xl font-black text-slate-900">{card.value}</p>
                            </div>
                        ))}
                    </div>

                    {flash?.error ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-medium text-rose-700">{flash.error}</div> : null}

                    <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-100 px-6 py-5">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Counter Workflow</p>
                            <h3 className="mt-2 text-2xl font-extrabold text-slate-900">{step === 4 ? 'Receipt Ready to Print' : steps.find((item) => item.id === step)?.title}</h3>
                        </div>
                        <div className="grid gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-5 md:grid-cols-3">
                            {steps.map((item) => (
                                <div key={item.id} className={`rounded-3xl border px-4 py-4 ${step === 4 || item.id < step ? 'border-emerald-200 bg-emerald-50' : step === item.id ? 'border-primary/40 bg-primary/10' : 'border-slate-200 bg-white'}`}>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Step {item.id}</p>
                                    <p className="mt-1 text-sm font-bold text-slate-900">{item.title}</p>
                                </div>
                            ))}
                        </div>
                        {step === 1 ? (
                            <div className="space-y-5 p-6">
                                <div className="flex flex-wrap gap-2">
                                    {categoryTabs.map((category) => (
                                        <button key={category} className={`rounded-full px-4 py-2 text-xs font-bold ${activeCategory === category ? 'bg-primary text-slate-900' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`} type="button" onClick={() => setActiveCategory(category)}>
                                            {category}
                                        </button>
                                    ))}
                                </div>
                                <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">Showing {filteredProducts.length} of {products.length} products</div>
                                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                    {filteredProducts.map((product) => {
                                        const inCart = cart.find((item) => item.id === product.id)?.quantity || 0;
                                        const disabled = Number(product.stock || 0) <= 0;
                                        return (
                                            <div key={product.id} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
                                                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                                                    {product.image_url ? (
                                                        <img alt={product.name} className="h-full w-full object-cover" src={product.image_url} />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-slate-300"><span className="material-symbols-outlined text-[34px]">image</span></div>
                                                    )}
                                                </div>
                                                <div className="space-y-4 p-5">
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div className="min-w-0">
                                                            <p className="truncate text-lg font-extrabold text-slate-900">{product.name}</p>
                                                            <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">{product.category}</p>
                                                        </div>
                                                        <p className="text-base font-black text-slate-900">{money(product.price)}</p>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-3 text-sm">
                                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Stock {product.stock}</span>
                                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">In Sale: {inCart}</span>
                                                    </div>
                                                    <button className="w-full rounded-2xl bg-primary py-3 text-sm font-bold text-slate-900 disabled:bg-slate-200 disabled:text-slate-500" disabled={disabled} type="button" onClick={() => addToCart(product)}>{disabled ? 'Out of Stock' : 'Add to Sale'}</button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="sticky bottom-4 rounded-[1.75rem] border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur">
                                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                                        <div className="flex flex-wrap items-center gap-3 text-sm">
                                            <span className="rounded-full bg-slate-100 px-3 py-1.5 font-bold text-slate-700">{itemCount} items selected</span>
                                            <span className="rounded-full bg-slate-100 px-3 py-1.5 font-bold text-slate-700">Total {money(subtotal)}</span>
                                        </div>
                                        <div className="flex flex-col gap-3 sm:flex-row">
                                            <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-900" disabled={!cart.length} type="button" onClick={clearSale}>Clear Sale</button>
                                            <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-slate-900 disabled:bg-slate-200 disabled:text-slate-500" disabled={!cart.length} type="button" onClick={() => setStep(2)}>Next: Optional Details</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : null}

                        {step === 2 ? (
                            <div className="grid gap-6 p-6 xl:grid-cols-[minmax(0,1.2fr)_340px]">
                                <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                                    <div className="grid gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Customer Name</label>
                                            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary focus:ring-primary" placeholder="Walk-in customer" type="text" value={data.customer_name} onChange={(event) => setData('customer_name', event.target.value)} />
                                        </div>
                                        <div>
                                            <label className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Phone Number</label>
                                            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary focus:ring-primary" placeholder="+92 3xx xxxxxxx" type="text" value={data.customer_phone} onChange={(event) => setData('customer_phone', event.target.value)} />
                                        </div>
                                    </div>
                                    <div className="mt-5">
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Cashier Notes</label>
                                        <textarea className="w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary focus:ring-primary" placeholder="Optional cashier note" rows="5" value={data.notes} onChange={(event) => setData('notes', event.target.value)} />
                                    </div>
                                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                        <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-900" type="button" onClick={() => setStep(1)}><span className="material-symbols-outlined text-[18px]">arrow_back</span>Back</button>
                                        <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-slate-900" type="button" onClick={() => setStep(3)}>Continue to Review</button>
                                    </div>
                                </section>
                                <aside className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Selected Sale</p>
                                    <div className="mt-4 space-y-3 rounded-[1.5rem] border border-slate-200 bg-white p-4 text-sm">
                                        <div className="flex justify-between text-slate-600"><span>Products</span><span className="font-semibold text-slate-900">{itemCount}</span></div>
                                        <div className="flex justify-between text-slate-600"><span>Customer</span><span className="font-semibold text-slate-900">{data.customer_name || 'Walk-in / Optional'}</span></div>
                                        <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900"><span>Total</span><span>{money(subtotal)}</span></div>
                                    </div>
                                </aside>
                            </div>
                        ) : null}
                        {step === 3 ? (
                            <form className="grid gap-6 p-6 xl:grid-cols-[minmax(0,1.15fr)_340px]" onSubmit={completeSale}>
                                <section className="space-y-5 rounded-[1.75rem] border border-slate-200 bg-white p-6">
                                    <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Order Summary</p>
                                        <div className="mt-4 space-y-3">
                                            {cart.map((item) => (
                                                <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <div className="size-14 overflow-hidden rounded-2xl bg-slate-100">
                                                            {item.image_url ? <img alt={item.name} className="h-full w-full object-cover" src={item.image_url} /> : <div className="flex h-full items-center justify-center text-slate-300"><span className="material-symbols-outlined text-[20px]">image</span></div>}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="truncate font-bold text-slate-900">{item.name}</p>
                                                            <p className="mt-1 text-sm text-slate-500">{item.quantity} x {money(item.price)}</p>
                                                        </div>
                                                    </div>
                                                    <p className="font-extrabold text-slate-900">{money(item.price * item.quantity)}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Customer Name</p>
                                            <p className="mt-2 text-lg font-extrabold text-slate-900">{data.customer_name || 'Walk-in Customer'}</p>
                                        </div>
                                        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Phone Number</p>
                                            <p className="mt-2 text-lg font-extrabold text-slate-900">{data.customer_phone || 'Not Provided'}</p>
                                        </div>
                                    </div>
                                    <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-900" type="button" onClick={() => setStep(2)}><span className="material-symbols-outlined text-[18px]">arrow_back</span>Back to Details</button>
                                </section>
                                <aside className="space-y-5 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                                    <div className="rounded-[1.5rem] border border-primary/20 bg-primary/10 p-4">
                                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Payment Method</p>
                                        <div className="mt-3 grid gap-3">
                                            {paymentOptions.map((option) => (
                                                <label key={option.value} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${data.payment_method === option.value ? 'border-primary bg-white' : 'border-white/70 bg-white/70'}`}>
                                                    <input checked={data.payment_method === option.value} className="h-4 w-4 text-primary focus:ring-primary" name="pos-payment-method" type="radio" onChange={() => setData('payment_method', option.value)} />
                                                    <span className="material-symbols-outlined text-slate-700">{option.icon}</span>
                                                    <span className="font-bold text-slate-900">{option.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4 text-sm">
                                        <div className="flex justify-between text-slate-600"><span>Products</span><span className="font-semibold text-slate-900">{itemCount}</span></div>
                                        <div className="mt-3 flex justify-between text-slate-600"><span>Total</span><span className="font-semibold text-slate-900">{money(subtotal)}</span></div>
                                    </div>
                                    {errors.items ? <p className="text-sm font-medium text-rose-600">{errors.items}</p> : null}
                                    <button className="w-full rounded-2xl bg-primary py-4 text-sm font-bold text-slate-900 disabled:bg-slate-200 disabled:text-slate-500" disabled={!cart.length || processing} type="submit">{processing ? 'Processing Transaction...' : 'Complete and Prepare Slip'}</button>
                                </aside>
                            </form>
                        ) : null}

                        {step === 4 && receipt ? (
                            <div className="grid gap-6 p-6 xl:grid-cols-[minmax(0,1.1fr)_320px]">
                                <section className="rounded-[1.75rem] border border-emerald-200 bg-white p-6">
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">Transaction Complete</p>
                                    <h4 className="mt-2 text-3xl font-extrabold text-slate-900">Receipt Ready for Printing</h4>
                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Order Number</p><p className="mt-2 text-lg font-extrabold text-slate-900">{receipt.order_number}</p></div>
                                        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Total</p><p className="mt-2 text-lg font-extrabold text-slate-900">Rs. {receipt.total}</p></div>
                                    </div>
                                </section>
                                <aside className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                                    <button className="w-full rounded-2xl bg-slate-900 py-4 text-sm font-bold text-white" type="button" onClick={() => printTransactionReceipt(receipt)}>Print Receipt Slip</button>
                                    <button className="w-full rounded-2xl border border-slate-200 bg-white py-4 text-sm font-bold text-slate-900" type="button" onClick={startNewSale}>Start New Sale</button>
                                </aside>
                            </div>
                        ) : null}
                    </section>
                    <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Recent POS Activity</p>
                                <h3 className="mt-2 text-2xl font-extrabold text-slate-900">Recent Transactions</h3>
                            </div>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{recentTransactions.length} records</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {recentTransactions.length ? recentTransactions.map((transaction) => (
                                <div key={transaction.id} className="flex items-center justify-between gap-4 px-6 py-5">
                                    <div>
                                        <p className="font-bold text-slate-900">{transaction.order_number}</p>
                                        <p className="mt-1 text-sm text-slate-500">{transaction.customer_name || 'Walk-in Customer'} · {money(transaction.total)}</p>
                                    </div>
                                    <p className="text-sm font-medium text-slate-500">{transaction.placed_at}</p>
                                </div>
                            )) : <div className="px-6 py-12 text-center text-sm text-slate-500">No POS transactions yet.</div>}
                        </div>
                    </section>
                </div>
            </AdminLayout>
        </>
    );
}
