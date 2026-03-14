import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/inertia-react';

const navItems = [
    { icon: 'dashboard', label: 'Dashboard', href: route('admin.dashboard'), keys: ['admin.dashboard'] },
    { icon: 'inventory_2', label: 'Products', href: route('admin.menu-management'), keys: ['admin.menu-management', 'admin.add-product'] },
    { icon: 'category', label: 'Categories', href: route('admin.categories'), keys: ['admin.categories', 'admin.categories.create', 'admin.categories.edit'] },
    { icon: 'shopping_cart', label: 'Orders', href: route('admin.order-management'), keys: ['admin.order-management'] },
    { icon: 'mail', label: 'Emails', href: route('admin.emails'), keys: ['admin.emails'] },
    { icon: 'point_of_sale', label: 'POS', href: route('pos.index'), keys: ['pos.index'] },
    { icon: 'bar_chart', label: 'Reports', href: route('admin.reports'), keys: ['admin.reports'] },
    { icon: 'settings', label: 'Settings', href: route('admin.settings'), keys: ['admin.settings'] },
];

const sidebarStorageKey = 'zeb-admin-sidebar-collapsed';

export default function AdminLayout({
    title,
    subtitle,
    searchPlaceholder = 'Search...',
    searchValue = '',
    onSearchChange = null,
    showSearch = false,
    headerActions = null,
    contentClassName = 'p-8',
    children,
}) {
    const { auth, adminNotifications } = usePage().props;
    const user = auth?.user || null;
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const notificationRef = useRef(null);

    useEffect(() => {
        try {
            const storedValue = window.localStorage.getItem(sidebarStorageKey);
            if (storedValue === 'true') {
                setCollapsed(true);
            }
        } catch (error) {
            // Ignore storage access failures.
        }
    }, []);

    useEffect(() => {
        try {
            window.localStorage.setItem(sidebarStorageKey, String(collapsed));
        } catch (error) {
            // Ignore storage access failures.
        }
    }, [collapsed]);

    useEffect(() => {
        if (!notificationsOpen) {
            return undefined;
        }

        const handleOutsideClick = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setNotificationsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [notificationsOpen]);

    const desktopSidebarWidth = collapsed ? 'lg:w-24' : 'lg:w-72';
    const desktopMainOffset = collapsed ? 'lg:ml-24' : 'lg:ml-72';
    const userName = user?.name || 'Admin User';
    const userSubtitle = user?.email || 'Administrator';
    const userRole = user?.is_admin ? 'Administrator' : 'Team Member';
    const settingsHref = route('admin.settings', { tab: 'profile' });
    const notificationItems = adminNotifications?.items || [];
    const notificationCount = adminNotifications?.count || 0;
    const toneClasses = {
        amber: 'bg-amber-100 text-amber-700',
        blue: 'bg-blue-100 text-blue-700',
        rose: 'bg-rose-100 text-rose-700',
        slate: 'bg-slate-100 text-slate-700',
        purple: 'bg-violet-100 text-violet-700',
    };

    const renderAvatar = (sizeClass, iconClass) => {
        if (user?.avatar_path) {
            return <img alt={userName} className={`${sizeClass} h-full w-full object-cover`} src={user.avatar_path} />;
        }

        return (
            <div className={`${sizeClass} flex items-center justify-center bg-slate-100 text-slate-400`}>
                <span className={`material-symbols-outlined ${iconClass}`}>account_circle</span>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-background-light text-slate-900">
            <div className="flex min-h-screen">
                {mobileOpen ? (
                    <button
                        aria-label="Close sidebar"
                        className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm lg:hidden"
                        type="button"
                        onClick={() => setMobileOpen(false)}
                    />
                ) : null}

                <aside
                    className={`fixed inset-y-0 left-0 z-40 flex w-72 -translate-x-full flex-col border-r border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)] transition-all duration-300 lg:translate-x-0 ${desktopSidebarWidth} ${mobileOpen ? 'translate-x-0' : ''}`}
                >
                    <div className={`flex items-center border-b border-slate-100 ${collapsed ? 'justify-center px-3 py-5' : 'justify-between px-5 py-5'}`}>
                        <Link href={route('admin.dashboard')} className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
                            <div className="flex size-11 items-center justify-center overflow-hidden rounded-2xl border border-primary/30 bg-white shadow-lg shadow-primary/15">
                                <img alt="Zeb Food Bank Logo" className="h-full w-full object-cover" src="/images/logo.png" />
                            </div>
                            {!collapsed ? (
                                <div>
                                    <h1 className="text-lg font-extrabold leading-tight tracking-tight text-slate-900">Zeb Food Bank</h1>
                                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">Admin Panel</p>
                                </div>
                            ) : null}
                        </Link>

                        {!collapsed ? (
                            <button
                                className="hidden rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:inline-flex"
                                type="button"
                                onClick={() => setCollapsed(true)}
                            >
                                <span className="material-symbols-outlined text-[20px]">left_panel_close</span>
                            </button>
                        ) : null}
                    </div>

                    <nav className="flex-1 space-y-1 px-3 py-5">
                        {navItems.map((item) => {
                            const active = item.keys.some((key) => route().current(key));

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`group flex items-center rounded-2xl px-4 py-3 transition-all ${
                                        collapsed ? 'justify-center' : 'gap-3'
                                    } ${
                                        active
                                            ? 'bg-primary text-slate-900 shadow-lg shadow-primary/20'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                    }`}
                                    title={collapsed ? item.label : undefined}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <span className="material-symbols-outlined text-[21px]">{item.icon}</span>
                                    {!collapsed ? <span className="text-sm font-semibold">{item.label}</span> : null}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="border-t border-slate-100 p-4">
                        <div className={`rounded-2xl border border-slate-100 bg-slate-50 transition-all ${collapsed ? 'px-3 py-4' : 'p-4'}`}>
                            <Link href={settingsHref} className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`} title={collapsed ? userName : undefined}>
                                <div className="size-11 overflow-hidden rounded-2xl">{renderAvatar('size-11 rounded-2xl', 'text-[28px]')}</div>
                                {!collapsed ? (
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-slate-900">{userName}</p>
                                        <p className="truncate text-xs text-slate-500">{userRole}</p>
                                    </div>
                                ) : null}
                            </Link>
                        </div>
                    </div>
                </aside>

                <main className={`flex-1 transition-all duration-300 ${desktopMainOffset}`}>
                    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
                        <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                            <div className="flex items-center gap-3">
                                <button
                                    className="inline-flex rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden"
                                    type="button"
                                    onClick={() => setMobileOpen(true)}
                                >
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                                <button
                                    className="hidden rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:inline-flex"
                                    type="button"
                                    onClick={() => setCollapsed((value) => !value)}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {collapsed ? 'left_panel_open' : 'left_panel_close'}
                                    </span>
                                </button>
                                <div>
                                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h2>
                                    {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {showSearch ? (
                                    <div className="hidden items-center gap-3 rounded-full border border-slate-200 bg-slate-100/80 px-4 py-2 lg:flex lg:w-80 xl:w-96">
                                        <span className="material-symbols-outlined text-slate-400">search</span>
                                        <input
                                            className="w-full appearance-none border-none bg-transparent p-0 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-none focus:outline-none focus:ring-0 focus-visible:outline-none"
                                            placeholder={searchPlaceholder}
                                            type="text"
                                            value={searchValue}
                                            onChange={onSearchChange ? (event) => onSearchChange(event.target.value) : undefined}
                                        />
                                    </div>
                                ) : null}
                                {headerActions}
                                <div className="relative" ref={notificationRef}>
                                    <button
                                        className="relative rounded-full border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                        type="button"
                                        onClick={() => setNotificationsOpen((value) => !value)}
                                    >
                                        <span className="material-symbols-outlined">notifications</span>
                                        {notificationCount > 0 ? (
                                            <span className="absolute -right-1 -top-1 flex min-h-[20px] min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                                                {notificationCount > 9 ? '9+' : notificationCount}
                                            </span>
                                        ) : null}
                                    </button>

                                    {notificationsOpen ? (
                                        <div className="absolute right-0 top-14 z-30 w-[360px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
                                            <div className="border-b border-slate-100 px-5 py-4">
                                                <div className="flex items-center justify-between gap-3">
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900">Notifications</p>
                                                        <p className="text-xs text-slate-500">
                                                            {notificationCount > 0
                                                                ? `${notificationCount} action item${notificationCount > 1 ? 's' : ''} need attention`
                                                                : 'No urgent admin alerts right now'}
                                                        </p>
                                                    </div>
                                                    <Link
                                                        className="text-xs font-bold uppercase tracking-[0.16em] text-primary hover:underline"
                                                        href={route('admin.order-management')}
                                                        onClick={() => setNotificationsOpen(false)}
                                                    >
                                                        Orders
                                                    </Link>
                                                </div>
                                            </div>

                                            {notificationItems.length > 0 ? (
                                                <div className="max-h-[420px] overflow-y-auto p-3">
                                                    {notificationItems.map((item) => (
                                                        <Link
                                                            key={item.id}
                                                            className="mb-2 flex items-start gap-3 rounded-2xl border border-slate-100 px-4 py-4 transition hover:border-primary/30 hover:bg-slate-50"
                                                            href={item.href}
                                                            onClick={() => setNotificationsOpen(false)}
                                                        >
                                                            <div className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-2xl ${toneClasses[item.tone] || toneClasses.slate}`}>
                                                                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                                                            </div>
                                                            <div className="min-w-0 flex-1">
                                                                <div className="flex items-start justify-between gap-3">
                                                                    <p className="text-sm font-bold text-slate-900">{item.title}</p>
                                                                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                                                                        {item.cta}
                                                                    </span>
                                                                </div>
                                                                <p className="mt-1 text-sm leading-relaxed text-slate-500">{item.message}</p>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="px-6 py-10 text-center">
                                                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                                                        <span className="material-symbols-outlined">notifications_active</span>
                                                    </div>
                                                    <p className="mt-4 text-sm font-bold text-slate-900">All clear</p>
                                                    <p className="mt-1 text-sm text-slate-500">
                                                        Orders, products, and categories do not need immediate action.
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    ) : null}
                                </div>
                                <Link
                                    href={settingsHref}
                                    className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1.5 shadow-sm transition hover:border-primary/30 hover:shadow-md"
                                >
                                    <div className="size-10 overflow-hidden rounded-full">{renderAvatar('size-10 rounded-full', 'text-[24px]')}</div>
                                    <div className="hidden min-w-0 text-left xl:block">
                                        <p className="truncate text-sm font-bold text-slate-900">{userName}</p>
                                        <p className="truncate text-xs text-slate-500">{userSubtitle}</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </header>

                    <div className={contentClassName}>{children}</div>
                </main>
            </div>
        </div>
    );
}
