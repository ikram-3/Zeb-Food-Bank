import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';
import { addCartItem, getCartCount, getCartItems, getCartSubtotal, subscribeToCartChanges } from '@/utils/cartStore';

const menuDocuments = [
    {
        title: 'Zeb Food Menu 2',
        subtitle: 'Visual menu PDF',
        file: '/menus/zeb-food-menu-2.pdf',
        description: 'Use this menu as a quick browse sheet for the current product lineup and pricing reference.',
    },
    {
        title: 'Zeb Food Menu',
        subtitle: 'Alternate menu PDF',
        file: '/menus/zeb-food.pdf',
        description: 'Second printable menu source. Keep both available so customers can compare or open the full document.',
    },
];

const orderSteps = [
    { icon: 'menu_book', title: 'Browse the PDFs', text: 'Open either menu PDF and review the current item lineup with full pricing.' },
    { icon: 'inventory_2', title: 'Pick published items', text: 'Use the admin-published item cards below for quick product selection and ordering.' },
    { icon: 'local_shipping', title: 'Send your order', text: 'Finalize the order and confirm delivery for Mingora, Islampur, and Marghazar.' },
];

export default function MenuPage({ auth, products = [] }) {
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
            <Head title="Menu - Zeb Food Bank" />

            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header
                    active="Menu"
                    auth={auth}
                    showSearch
                    searchValue={search}
                    onSearchChange={setSearch}
                    searchPlaceholder="Search menu items or categories..."
                />

                <main>
                    <section className="px-6 py-16 lg:px-20">
                        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                            <div>
                                <span className="inline-flex rounded-full bg-primary/20 px-4 py-1.5 text-sm font-bold text-slate-900">
                                    Full Menu and Easy Ordering
                                </span>
                                <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                                    Browse the real menu PDFs and order from database products.
                                </h1>
                                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                                    The menu page uses your two PDF menus as the visual reference and keeps a live database-backed
                                    product section under them so customers can browse and order more easily.
                                </p>
                                <div className="mt-8 flex flex-wrap gap-3">
                                    <span className="rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold">Two live menu documents</span>
                                    <span className="rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold">Database product sync</span>
                                    <span className="rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold">Easy browse and order</span>
                                </div>
                                <div className="mt-8 flex flex-wrap items-center gap-3">
                                    <div className="rounded-2xl bg-white px-5 py-3 shadow-sm">
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Selected</p>
                                        <p className="mt-1 text-lg font-extrabold text-slate-900">{cartCount} items</p>
                                    </div>
                                    <div className="rounded-2xl bg-white px-5 py-3 shadow-sm">
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Subtotal</p>
                                        <p className="mt-1 text-lg font-extrabold text-slate-900">Rs. {cartSubtotal.toFixed(2)}</p>
                                    </div>
                                    <Link className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800" href={route('cart')}>
                                        Continue to Checkout
                                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="rounded-[2rem] border border-primary/20 bg-slate-900 p-8 text-white shadow-2xl">
                                <h2 className="text-2xl font-bold">Menu Access</h2>
                                <p className="mt-2 text-sm leading-6 text-slate-300">
                                    Open the menu files directly, download them, or use the database-published item section below for a
                                    simpler ordering view.
                                </p>
                                <div className="mt-8 space-y-4">
                                    {menuDocuments.map((menu) => (
                                        <div key={menu.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{menu.subtitle}</p>
                                            <h3 className="mt-2 text-lg font-bold">{menu.title}</h3>
                                            <p className="mt-2 text-sm text-slate-300">{menu.description}</p>
                                            <div className="mt-4 flex gap-3">
                                                <a className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-slate-900" href={menu.file} target="_blank" rel="noreferrer">
                                                    Open PDF
                                                </a>
                                                <a className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white" href={menu.file} download>
                                                    Download
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white/80 px-6 py-16 lg:px-20">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <h2 className="text-3xl font-bold">Menu PDFs</h2>
                                    <p className="mt-2 text-slate-600">Both provided menu files are embedded here so customers can scroll and choose visually.</p>
                                </div>
                                <span className="text-sm font-semibold text-primary">Directly sourced from your uploaded files</span>
                            </div>

                            <div className="grid gap-6 lg:grid-cols-2">
                                {menuDocuments.map((menu) => (
                                    <div key={menu.title} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-background-light shadow-sm">
                                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                                            <div>
                                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{menu.subtitle}</p>
                                                <h3 className="mt-1 text-2xl font-bold">{menu.title}</h3>
                                            </div>
                                            <a className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white" href={menu.file} target="_blank" rel="noreferrer">
                                                View Full
                                            </a>
                                        </div>
                                        <iframe className="h-[640px] w-full bg-white" src={`${menu.file}#toolbar=0&navpanes=0&scrollbar=0`} title={menu.title} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="px-6 py-16 lg:px-20">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <h2 className="text-3xl font-bold">Database Products</h2>
                                    <p className="mt-2 text-slate-600">
                                        Products saved from the admin panel are shown here with price, stock, and image links coming from the database.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                                selectedCategory === category
                                                    ? 'bg-slate-900 text-white'
                                                    : 'border border-slate-200 bg-white text-slate-700 hover:border-primary'
                                            }`}
                                            type="button"
                                            onClick={() => setSelectedCategory(category)}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {visibleProducts.length ? (
                                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                                    {visibleProducts.map((product) => (
                                        <div key={product.id} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm">
                                            <div className="h-52 w-full bg-slate-100">
                                                <img
                                                    alt={product.name}
                                                    className="h-full w-full object-cover"
                                                    src={product.image_url || '/images/logo.png'}
                                                />
                                            </div>
                                            <div className="p-6">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{product.category}</p>
                                                        <h3 className="mt-2 text-xl font-bold">{product.name}</h3>
                                                    </div>
                                                    <span className="rounded-full bg-primary/15 px-3 py-1 text-sm font-bold text-slate-900">
                                                        {product.price_label}
                                                    </span>
                                                </div>

                                                {product.badge_text ? (
                                                    <div
                                                        className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase ${
                                                            product.badge_tone === 'danger'
                                                                ? 'bg-red-100 text-red-700'
                                                                : product.badge_tone === 'success'
                                                                  ? 'bg-emerald-100 text-emerald-700'
                                                                  : 'bg-primary text-slate-900'
                                                        }`}
                                                    >
                                                        {product.badge_text}
                                                    </div>
                                                ) : null}

                                                <p className="mt-4 min-h-[48px] text-sm leading-6 text-slate-600">
                                                    {product.description || 'Database product item.'}
                                                </p>

                                                <div className="mt-5 flex items-center justify-between">
                                                    <span className="text-sm font-medium text-slate-500">Stock: {product.stock}</span>
                                                    <button
                                                        className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                                                            recentlyAddedId === product.id
                                                                ? 'bg-slate-900 text-white'
                                                                : 'bg-primary text-slate-900 hover:bg-primary/90'
                                                        }`}
                                                        type="button"
                                                        onClick={() => handleAddToCart(product)}
                                                    >
                                                        {recentlyAddedId === product.id ? 'Added' : 'Add to Order'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-white px-8 py-14 text-center text-slate-500">
                                    No products in the database yet. Run the seeder or add products from the admin panel.
                                </div>
                            )}
                        </div>
                    </section>

                    <section className="px-6 py-16 lg:px-20">
                        <div className="mx-auto max-w-7xl rounded-[2rem] border border-primary/20 bg-gradient-to-r from-primary/20 to-white p-8 md:p-12">
                            <h2 className="text-3xl font-bold">How ordering works now</h2>
                            <div className="mt-10 grid gap-6 md:grid-cols-3">
                                {orderSteps.map((step) => (
                                    <div key={step.title} className="rounded-2xl bg-white/80 p-6 shadow-sm">
                                        <span className="material-symbols-outlined text-4xl text-primary">{step.icon}</span>
                                        <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                                        <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>

                <Footer auth={auth} />
            </div>
        </>
    );
}
