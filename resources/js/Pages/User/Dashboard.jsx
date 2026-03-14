import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';

const recentOrders = [
    { id: 1, status: 'Out for Delivery', statusColor: 'blue', location: 'Islampur', date: 'Oct 24, 2023', total: '$0.00' },
    { id: 2, status: 'Delivered', statusColor: 'green', location: 'Mingora', date: 'Oct 20, 2023', total: '$0.00' },
    { id: 3, status: 'Delivered', statusColor: 'green', location: 'Marghazar', date: 'Oct 15, 2023', total: '$0.00' },
];

const savedAddresses = [
    { id: 1, label: 'HOME', icon: 'home', title: 'Mingora', description: 'Main Street, Sector 4, Mingora City' },
    { id: 2, label: 'OFFICE', icon: 'work', title: 'Islampur', description: 'Industrial Area, Block B, Islampur' },
    { id: 3, label: 'OTHER', icon: 'favorite', title: 'Marghazar', description: 'Hilltop Villas, Unit 12, Marghazar' },
];

const favoriteItems = [
    {
        id: 1,
        name: 'Zinger Burger',
        description: 'Classic spicy breast piece',
        price: '$0.00',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlwoRMm0dbcMZkBsOht8WwIFcx-xl-JMemTx1g-sV3Kwpn_4yNa3FSijts0nnRGkGhhARKLwEK4nMVzeACJTS4y8EHWYuxaDr6S1_smSVC8ZxL0U-3nePMjVfwcQXJM6YXx7wbyxANujuEoxKu3_bJazFcHNeF6Rg9rvkw7zthTOy3gwvC3ADjQ3Ksau-Hoj35YteyFxW1x1IlEcNaNw8rdIaG05DLixffoRuEc7gEMPuy50lJKTTeSdleDD1dfEhyHNX1shWHH3g',
    },
    {
        id: 2,
        name: 'Hot Wings (10pcs)',
        description: 'Extra crunchy & spicy',
        price: '$0.00',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARCe_17huGbck0wxZJzUyq08IiQghAyVC6WDcKWnB43J90WxTTJiYRv230pgAqCZpY7BhYshWyzNsiiADCneRdQDiIlXQyxfeq2788yVx9DfrrO0EA0vsW2_vyHR5Fbf_Ml-H4R4eIv8gyQQT7aFjsJc41lxgdpjDvmIn4SWZ5TxzIrBv1obWGWn6syLYBKaBhLYGNLndLpPgojmjqW7yYIok78GJ7tPak_zO_W3jgBPq4th01VKhn--TXExP-aKnawr2vDfFiWFE',
    },
];

export default function UserDashboard({ auth }) {
    const userName = auth?.user?.name || 'Ahmed Khan';
    const userEmail = auth?.user?.email || 'ahmed.k@email.com';

    return (
        <>
            <Head title="User Dashboard" />

            <div className="flex min-h-screen bg-background-light font-display text-slate-900">
                <aside className="hidden w-72 flex-col border-r border-slate-200 bg-white lg:flex">
                    <div className="p-6">
                        <div className="mb-8 flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-full bg-primary">
                                <span className="material-symbols-outlined text-slate-900">restaurant</span>
                            </div>
                            <div>
                                <h1 className="text-lg font-bold leading-none">Zeb Food Bank</h1>
                                <p className="text-xs text-slate-500">User Dashboard</p>
                            </div>
                        </div>

                        <nav className="space-y-1">
                            <a className="flex items-center gap-3 rounded-full bg-primary px-4 py-3 font-medium text-slate-900" href="#">
                                <span className="material-symbols-outlined">dashboard</span>
                                <span>Overview</span>
                            </a>
                            <a className="flex items-center gap-3 rounded-full px-4 py-3 transition-colors hover:bg-slate-100" href="#">
                                <span className="material-symbols-outlined">history</span>
                                <span>Order History</span>
                            </a>
                            <a className="flex items-center gap-3 rounded-full px-4 py-3 transition-colors hover:bg-slate-100" href="#">
                                <span className="material-symbols-outlined">location_on</span>
                                <span>Saved Addresses</span>
                            </a>
                            <a className="flex items-center gap-3 rounded-full px-4 py-3 transition-colors hover:bg-slate-100" href="#">
                                <span className="material-symbols-outlined">manage_accounts</span>
                                <span>Profile Settings</span>
                            </a>
                            <a className="flex items-center gap-3 rounded-full px-4 py-3 transition-colors hover:bg-slate-100" href="#">
                                <span className="material-symbols-outlined">support_agent</span>
                                <span>Support</span>
                            </a>
                        </nav>
                    </div>

                    <div className="mt-auto border-t border-slate-200 p-6">
                        <div className="flex items-center gap-3">
                            <div
                                className="size-10 rounded-full bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYstrsylasm5DzNMjVD_H6LVQtjOzVRWcsaze1gMDgoKVr1cGV0Z40wmq59FDutS37WuuAF7u-UtJ6-3luidfZ_t6COr4ALg2GmWFfzOlY91JsDIZbFaY3DQSdnK6UVq4bqFEFE8djTM2VgPaDFWvn0Zv-VVuiiuUsXC-Ulaba94zEmNzTwZh1aipKfazULdi07vqS5CYuTit2iUTrzManqLDKxWPOfaPeTIWXJDGS3rJlBTjLROMp536fruMQHEpz0iK4IOJex5E')",
                                }}
                            />
                            <div className="min-w-0 flex-1 overflow-hidden">
                                <p className="truncate text-sm font-bold">{userName}</p>
                                <p className="truncate text-xs text-slate-500">{userEmail}</p>
                            </div>
                            <Link href={route('logout')} method="post" as="button" className="text-slate-400 transition-colors hover:text-slate-700">
                                <span className="material-symbols-outlined">logout</span>
                            </Link>
                        </div>
                    </div>
                </aside>

                <main className="flex-1 overflow-y-auto">
                    <header className="p-6 lg:p-8">
                        <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 md:flex-row md:items-center lg:p-8">
                            <div className="flex items-center gap-6">
                                <div className="size-24 rounded-full border-4 border-primary p-1">
                                    <div
                                        className="size-full rounded-full bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaKWgQUK5Oro41S9__OkHanFZyoCJQFQtnA-q_4iAJFpn8wkhL7udtMyjcyT8UZzuG59pKZFIu1EbGZBv0CV1Klx8cvM7kwMV_HakI9tQTqHatkuXF5WilFpdznSOyybtymUwBN72lxxXOc-xCyajR5KV7eO-NIJFfE6kbQqLd641j7czP6sSw9IV8lUm9z5deJWKYEorKZSfsd-gzGi_C6XwPAF4vIWIs_jSON9cdH5cFnCWS9ulL7GX3LvcVr3E_QHIwTRHCK2g')",
                                        }}
                                    />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold tracking-tight">Welcome back, {userName.split(' ')[0]}!</h2>
                                    <p className="mt-1 text-slate-500">Manage your food bank orders and delivery locations.</p>
                                </div>
                            </div>

                            <Link
                                href={route('order.now')}
                                className="flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-slate-900 transition-all hover:bg-primary/90"
                            >
                                <span className="material-symbols-outlined">add_shopping_cart</span>
                                New Order
                            </Link>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 gap-8 px-6 pb-8 lg:px-8 xl:grid-cols-3">
                        <div className="space-y-8 xl:col-span-2">
                            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                                <div className="flex items-center justify-between border-b border-slate-200 p-6">
                                    <h3 className="text-xl font-bold">Recent Orders</h3>
                                    <a className="text-sm font-semibold text-primary hover:underline" href="#">
                                        View All
                                    </a>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Status</th>
                                                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Location</th>
                                                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Date</th>
                                                <th className="px-6 py-4 text-right text-xs font-bold uppercase text-slate-500">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {recentOrders.map((order) => (
                                                <tr key={order.id} className="transition-colors hover:bg-slate-50/50">
                                                    <td className="px-6 py-4">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                                                                order.statusColor === 'blue'
                                                                    ? 'bg-blue-100 text-blue-700'
                                                                    : 'bg-green-100 text-green-700'
                                                            }`}
                                                        >
                                                            <span
                                                                className={`size-2 rounded-full ${
                                                                    order.statusColor === 'blue' ? 'bg-blue-500' : 'bg-green-500'
                                                                }`}
                                                            />
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm font-medium">{order.location}</td>
                                                    <td className="px-6 py-4 text-sm text-slate-500">{order.date}</td>
                                                    <td className="px-6 py-4 text-right text-sm font-bold">{order.total}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                            <section className="space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <h3 className="text-xl font-bold">Saved Addresses</h3>
                                    <button className="rounded-full p-2 text-primary transition-colors hover:bg-primary/10" type="button">
                                        <span className="material-symbols-outlined">add_location_alt</span>
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    {savedAddresses.map((address) => (
                                        <div
                                            key={address.id}
                                            className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-primary"
                                        >
                                            <div className="mb-4 flex items-center justify-between">
                                                <div className="rounded-lg bg-slate-100 p-2 transition-colors group-hover:bg-primary/20">
                                                    <span className="material-symbols-outlined text-slate-600">{address.icon}</span>
                                                </div>
                                                <span className="text-xs font-bold text-slate-400">{address.label}</span>
                                            </div>
                                            <h4 className="font-bold">{address.title}</h4>
                                            <p className="mt-1 text-xs text-slate-500">{address.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div className="space-y-8">
                            <section className="rounded-xl border border-slate-200 bg-white p-6">
                                <h3 className="mb-6 text-xl font-bold">Favorite Items</h3>
                                <div className="space-y-4">
                                    {favoriteItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex cursor-pointer items-center gap-4 rounded-lg border border-transparent p-3 transition-colors hover:border-slate-100 hover:bg-slate-50"
                                        >
                                            <div className="size-16 shrink-0 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }} />
                                            <div className="flex-1">
                                                <h4 className="font-bold">{item.name}</h4>
                                                <p className="text-xs text-slate-500">{item.description}</p>
                                                <div className="mt-1 flex items-center justify-between">
                                                    <span className="font-bold text-primary">{item.price}</span>
                                                    <button className="rounded bg-primary/10 p-1 transition-colors hover:bg-primary" type="button">
                                                        <span className="material-symbols-outlined text-sm text-slate-900">add</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    href={route('order.now')}
                                    className="mt-6 block w-full rounded-full border-2 border-primary py-3 text-center font-bold text-slate-900 transition-all hover:bg-primary"
                                >
                                    Browse Menu
                                </Link>
                            </section>

                            <section className="relative overflow-hidden rounded-xl bg-slate-900 p-6 text-white">
                                <div className="relative z-10">
                                    <h3 className="mb-2 text-xl font-bold">Need Help?</h3>
                                    <p className="mb-6 text-sm text-slate-100/80">
                                        Our support team is available 24/7 for any queries regarding your delivery.
                                    </p>
                                    <button className="rounded-full bg-white px-6 py-2 text-sm font-bold text-slate-900" type="button">
                                        Chat Now
                                    </button>
                                </div>
                                <span className="material-symbols-outlined absolute -bottom-4 -right-4 rotate-12 text-9xl opacity-10">headset_mic</span>
                            </section>

                            <section className="relative h-48 overflow-hidden rounded-xl border border-slate-200">
                                <img
                                    className="h-full w-full object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG-8nBpVvrzxtTbx5D-a7ORe3KiFsw34WiYNEx4Sdf4t5PWA-2YrrWrDLUsPIaZH5N-iTuweLkMluCB4aCSvcdhf7ZRxZbUIl3_vIfDrjkAI2Cwt-aFFV66xdLwjcYXi6t76-DIEjIVvF3dvGmBVPaiX7ZI_WbRnV-UfRAqp9MPv_QANMNpTYnxDXPYIAWx1jNQfjTVg9n8dn5xGcEU4KBk2G11hqSdzdlqR0eBVAoU2mn2BkBu-ojMWacoM69_3ixKhp2Sx37ayw"
                                    alt="Map"
                                />
                                <div className="absolute inset-0 bg-black/20" />
                                <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900 shadow-lg">
                                    <span className="size-2 animate-ping rounded-full bg-red-500" />
                                    Live Tracking
                                </div>
                            </section>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
