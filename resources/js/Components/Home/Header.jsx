import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/inertia-react';
import { getCartCount, getCartItems, subscribeToCartChanges } from '@/utils/cartStore';

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Product', href: 'order.now' },
    { label: 'Menu', href: 'menu.page' },
    { label: 'Visit Us', href: 'visit.us' },
    { label: 'About Us', href: 'about.us' },
    { label: 'Contact', href: 'contact.us' },
    { label: 'Support', href: 'support' },
];

export default function Header({
    active = 'Home',
    auth,
    showSearch = false,
    searchValue = '',
    onSearchChange = null,
    searchPlaceholder = 'Search food or categories...',
}) {
    const accountHref = auth?.user ? route('dashboard') : route('login');
    const [cartCount, setCartCount] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        setCartCount(getCartCount(getCartItems()));

        return subscribeToCartChanges((items) => {
            setCartCount(getCartCount(items));
        });
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [active]);

    const resolveHref = (item) => {
        if (item.href === 'order.now') return route('order.now');
        if (item.href === 'menu.page') return route('menu.page');
        if (item.href === 'visit.us') return route('visit.us');
        if (item.href === 'about.us') return route('about.us');
        if (item.href === 'contact.us') return route('contact.us');
        if (item.href === 'support') return route('support');
        return item.href;
    };

    const linkClass = (isActive) =>
        `inline-flex items-center border-b-2 px-1 py-2 text-sm font-semibold transition-colors ${
            isActive ? 'border-primary text-slate-900' : 'border-transparent text-slate-600 hover:border-primary/55 hover:text-slate-900'
        }`;

    const mobileLinkClass = (isActive) =>
        `flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
            isActive ? 'border-primary/40 bg-primary/10 text-slate-900' : 'border-slate-200 bg-white text-slate-700 hover:border-primary/30'
        }`;

    return (
        <div className="sticky top-0 z-50">
            <div className="relative overflow-hidden bg-primary px-3 py-1.5 sm:px-6 lg:px-12 xl:px-20">
                <div className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-white/10" />
                <p className="relative text-center text-[11px] font-bold tracking-[0.08em] text-slate-900 sm:text-xs">
                    Free delivery in Mingora, Islampur and Marghazar
                </p>
            </div>

            <header className="border-b border-white/20 bg-white/35 px-3 py-2 shadow-[0_10px_32px_rgba(15,23,42,0.07)] backdrop-blur-2xl sm:px-4 lg:px-8 xl:px-16">
                <div className="rounded-[1.5rem] border border-white/45 bg-white/40 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] sm:px-4">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/35 bg-white shadow-lg shadow-primary/15">
                                <img alt="Zeb Food Bank Logo" className="h-full w-full object-cover" src="/images/logo.png" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">Zeb Food Bank</h2>
                                <p className="hidden text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500 sm:block">Fresh Food Fast Service</p>
                            </div>
                        </Link>

                        <nav className="ml-4 hidden items-center gap-5 lg:flex xl:gap-6">
                            {navItems.map((item) => (
                                <Link key={item.label} href={resolveHref(item)} className={linkClass(item.label === active)}>
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        {showSearch ? (
                            <div className="ml-auto hidden min-w-[220px] max-w-[280px] flex-1 lg:block">
                                <label className="relative block w-full">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500">
                                        <span className="material-symbols-outlined text-[18px]">search</span>
                                    </div>
                                    <input
                                        className="h-10 w-full appearance-none rounded-2xl border border-transparent bg-white/85 pl-11 pr-4 text-sm text-slate-900 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65)] outline-none placeholder:text-slate-500 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary/30 focus-visible:outline-none"
                                        placeholder={searchPlaceholder}
                                        type="text"
                                        value={searchValue}
                                        onChange={onSearchChange ? (event) => onSearchChange(event.target.value) : undefined}
                                    />
                                </label>
                            </div>
                        ) : (
                            <div className="ml-auto hidden lg:block" />
                        )}

                        <div className="ml-auto flex items-center gap-2">
                            <Link
                                href={route('cart')}
                                className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-white/55 bg-white/72 text-slate-900 transition-all hover:border-primary/40 hover:bg-primary/15"
                            >
                                <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
                                {cartCount > 0 ? (
                                    <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-slate-900 ring-2 ring-white/85">
                                        {cartCount > 99 ? '99+' : cartCount}
                                    </span>
                                ) : null}
                            </Link>

                            <Link
                                href={accountHref}
                                className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-white/55 bg-white/72 text-slate-900 transition-all hover:border-primary/40 hover:bg-primary/15 sm:flex"
                            >
                                <span className="material-symbols-outlined text-[20px]">person</span>
                            </Link>

                            <button
                                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/55 bg-white/72 text-slate-900 transition-all hover:border-primary/40 hover:bg-primary/15 lg:hidden"
                                type="button"
                                onClick={() => setMobileMenuOpen((value) => !value)}
                            >
                                <span className="material-symbols-outlined text-[20px]">{mobileMenuOpen ? 'close' : 'menu'}</span>
                            </button>
                        </div>
                    </div>

                    {mobileMenuOpen ? (
                        <div className="mt-4 border-t border-slate-200/80 pt-4 lg:hidden">
                            {showSearch ? (
                                <div className="mb-4">
                                    <label className="relative block w-full">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500">
                                            <span className="material-symbols-outlined text-[18px]">search</span>
                                        </div>
                                        <input
                                            className="h-11 w-full appearance-none rounded-2xl border border-transparent bg-white pl-11 pr-4 text-sm text-slate-900 shadow-[inset_0_0_0_1px_rgba(226,232,240,0.95)] outline-none placeholder:text-slate-500 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary/30 focus-visible:outline-none"
                                            placeholder={searchPlaceholder}
                                            type="text"
                                            value={searchValue}
                                            onChange={onSearchChange ? (event) => onSearchChange(event.target.value) : undefined}
                                        />
                                    </label>
                                </div>
                            ) : null}

                            <div className="grid gap-2">
                                {navItems.map((item) => {
                                    const isActive = item.label === active;

                                    return (
                                        <Link key={item.label} href={resolveHref(item)} className={mobileLinkClass(isActive)}>
                                            <span>{item.label}</span>
                                            <span className={`h-[2px] w-8 rounded-full ${isActive ? 'bg-primary' : 'bg-slate-200'}`} />
                                        </Link>
                                    );
                                })}

                                <Link href={accountHref} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                                    <span>Account</span>
                                    <span className="material-symbols-outlined text-[18px] text-slate-400">person</span>
                                </Link>
                            </div>
                        </div>
                    ) : null}
                </div>
            </header>
        </div>
    );
}
