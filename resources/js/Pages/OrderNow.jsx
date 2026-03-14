import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';
import { addCartItem, getCartCount, getCartItems, getCartSubtotal, subscribeToCartChanges } from '@/utils/cartStore';

export default function OrderNow({ auth, products = [] }) {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [cartCount, setCartCount] = useState(0);
    const [cartSubtotal, setCartSubtotal] = useState(0);
    const [recentlyAddedId, setRecentlyAddedId] = useState(null);

    const categories = useMemo(() => ['All', ...new Set(products.map((product) => product.category))], [products]);

    const visibleProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        return products.filter((product) => {
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            const haystack = `${product.name} ${product.category} ${product.description || ''}`.toLowerCase();
            const matchesSearch = !query || haystack.includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [products, search, selectedCategory]);

    useEffect(() => {
        const syncCartSummary = (items) => {
            setCartCount(getCartCount(items));
            setCartSubtotal(getCartSubtotal(items));
        };

        syncCartSummary(getCartItems());

        return subscribeToCartChanges(syncCartSummary);
    }, []);

    const handleAddToCart = (product) => {
        addCartItem(product);
        setRecentlyAddedId(product.id);

        window.setTimeout(() => {
            setRecentlyAddedId((currentId) => (currentId === product.id ? null : currentId));
        }, 1400);
    };

    return (
        <>
            <Head title="Order Now - Zeb Food Bank" />

            <div className="relative flex min-h-screen w-full flex-col bg-background-light font-display text-slate-900">
                <div className="layout-container flex h-full grow flex-col">
                    <Header
                        active="Product"
                        auth={auth}
                        showSearch
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products or categories..."
                    />

                    <main className="flex-1 px-6 py-8 lg:px-20">
                        <div className="mb-10 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/20 to-primary/5 p-8">
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div className="flex flex-col gap-2">
                                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Checkout Journey</p>
                                    <h1 className="text-4xl font-black leading-tight tracking-tight">Select products first, then complete your order</h1>
                                    <div className="flex items-center gap-2 text-slate-700">
                                        <span className="material-symbols-outlined text-primary">local_shipping</span>
                                        <p className="text-base font-semibold">Free delivery to Mingora, Islampur, and Marghazar</p>
                                    </div>
                                </div>
                                <div className="grid gap-3 sm:grid-cols-3">
                                    <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Step 1</p>
                                        <p className="mt-1 text-sm font-bold text-slate-900">Select Products</p>
                                    </div>
                                    <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Step 2</p>
                                        <p className="mt-1 text-sm font-bold text-slate-900">Enter Details</p>
                                    </div>
                                    <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Step 3</p>
                                        <p className="mt-1 text-sm font-bold text-slate-900">Complete Order</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8 flex flex-col gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Current Cart</p>
                                <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{cartCount} item{cartCount === 1 ? '' : 's'} selected</h2>
                                <p className="mt-1 text-sm text-slate-500">Add products here, then move to checkout to enter the shipping and contact details.</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="rounded-2xl bg-slate-50 px-5 py-3 text-right">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Subtotal</p>
                                    <p className="mt-1 text-xl font-extrabold text-slate-900">Rs. {cartSubtotal.toFixed(2)}</p>
                                </div>
                                <Link className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800" href={route('cart')}>
                                    Go to Checkout
                                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                </Link>
                            </div>
                        </div>

                        <div className="scrollbar-hide mb-8 flex gap-3 overflow-x-auto pb-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={`flex h-10 shrink-0 items-center justify-center rounded-full px-6 text-sm ${
                                        selectedCategory === category
                                            ? 'bg-primary font-bold text-slate-900 shadow-lg shadow-primary/20'
                                            : 'bg-slate-200/50 font-semibold text-slate-700 transition-colors hover:bg-primary/20'
                                    }`}
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className="mb-12">
                            <div className="mb-6 flex items-center justify-between">
                                <h2 className="text-2xl font-extrabold tracking-tight">Available Items</h2>
                                <Link className="text-sm font-bold text-primary hover:underline" href={route('menu.page')}>
                                    View Full Menu
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {visibleProducts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/50 bg-white transition-all hover:shadow-xl hover:shadow-primary/5"
                                    >
                                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                                            <img
                                                alt={item.name}
                                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                src={item.image_url || '/images/logo.png'}
                                            />
                                            {item.badge_text ? (
                                                <div
                                                    className={`absolute left-3 top-3 rounded px-2 py-1 text-[10px] font-black uppercase tracking-wider ${
                                                        item.badge_tone === 'danger'
                                                            ? 'bg-red-500 text-white'
                                                            : item.badge_tone === 'success'
                                                              ? 'bg-green-500 text-white'
                                                              : 'bg-primary text-slate-900'
                                                    }`}
                                                >
                                                    {item.badge_text}
                                                </div>
                                            ) : null}
                                        </div>

                                        <div className="flex flex-1 flex-col p-5">
                                            <div className="mb-2 flex items-start justify-between gap-3">
                                                <h3 className="text-lg font-bold">{item.name}</h3>
                                                <span className="text-lg font-black text-primary">{item.price_label}</span>
                                            </div>
                                            <p className="mb-6 flex-1 text-sm text-slate-500">{item.description}</p>
                                            <button
                                                className={`flex w-full items-center justify-center gap-2 rounded-full py-3 font-bold transition-colors ${
                                                    recentlyAddedId === item.id
                                                        ? 'bg-slate-900 text-white'
                                                        : 'bg-primary text-slate-900 hover:bg-primary/90'
                                                }`}
                                                type="button"
                                                onClick={() => handleAddToCart(item)}
                                            >
                                                <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
                                                {recentlyAddedId === item.id ? 'Added to Cart' : 'Add to Cart'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {visibleProducts.length === 0 ? (
                                <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white px-8 py-14 text-center">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                                        <span className="material-symbols-outlined text-3xl">search_off</span>
                                    </div>
                                    <h3 className="mt-5 text-2xl font-extrabold text-slate-900">No products matched the search</h3>
                                    <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
                                        Change the search term or category filter to load more products.
                                    </p>
                                </div>
                            ) : null}
                        </div>

                        <div className="flex flex-col items-center justify-between gap-6 rounded-xl bg-background-dark p-10 text-center md:flex-row md:text-left">
                            <div className="max-w-xl">
                                <h2 className="mb-4 text-3xl font-black leading-tight text-primary">Fastest Delivery in Swat Valley</h2>
                                <p className="font-medium text-slate-300">
                                    Ordering for a large group? Get special discounts for Mingora, Islampur, and Marghazar residents.
                                    Fresh food delivered to your doorstep within 30 minutes.
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-6xl text-primary">delivery_dining</span>
                            </div>
                        </div>
                    </main>

                    <div className="sticky bottom-4 z-50 mx-6 flex items-center justify-between rounded-full bg-slate-900 p-4 text-white shadow-2xl md:hidden">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-full bg-primary text-slate-900">
                                <span className="material-symbols-outlined">shopping_basket</span>
                            </div>
                            <div>
                                <p className="text-xs font-bold leading-none text-slate-400">Your Cart</p>
                                <p className="text-sm font-black">{cartCount} items · Rs. {cartSubtotal.toFixed(2)}</p>
                            </div>
                        </div>
                        <Link className="rounded-full bg-primary px-6 py-2 text-sm font-black text-slate-900" href={route('cart')}>
                            Checkout
                        </Link>
                    </div>

                    <Footer auth={auth} />
                </div>
            </div>
        </>
    );
}
