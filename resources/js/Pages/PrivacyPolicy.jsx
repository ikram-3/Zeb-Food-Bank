import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

const quickLinks = [
    { label: 'Introduction', id: 'introduction' },
    { label: 'Data Collection', id: 'data-collection' },
    { label: 'Data Usage', id: 'how-we-use' },
    { label: 'Third-Party Sharing', id: 'third-party' },
    { label: 'Your Rights', id: 'rights' },
];

export default function PrivacyPolicy({ auth }) {
    return (
        <>
            <Head title="Privacy Policy - Zeb Food Bank" />

            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light font-display text-slate-900">
                <Header active="Privacy" auth={auth} />

                <main className="flex flex-1 flex-col items-center">
                    <div className="w-full max-w-[960px] px-4 py-8">
                        <div className="@container mb-8">
                            <div
                                className="relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-xl bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCwsDKtBne7TTSmoahqZQGyHxterKwq59p3bjRWjDMTNAb--oYvSaLpj6KiwIEKvbJLgkbeJ1A47ZCHwMI2Aucn1n1DjZC6D9AhxW1O1UAYembDz3b_W3g7q5q1ZfU0sLKsVnd-EhY8L0THNO4bfNO80uKmAJeynbPiGNuDLE8Y9NoS-xwHe6JKjm3ct3TLBoqwQ7G6KQ9rKcfsCCaRXDjlzmH9cHBmFF0G_l1nn5FgrTNXGYAWHCXXg8JALrhY2lAULAjsp9K608E")',
                                }}
                            >
                                <div className="p-8">
                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">Legal</span>
                                    </div>
                                    <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">Privacy Policy</h1>
                                    <p className="mt-2 max-w-xl text-white/80">
                                        Last Updated: October 2023. We value your trust and are committed to protecting your personal information.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8 flex items-center gap-2 text-sm">
                            <Link className="font-medium text-primary hover:underline" href="/">
                                Home
                            </Link>
                            <span className="material-symbols-outlined text-xs text-slate-400">chevron_right</span>
                            <span className="font-medium text-slate-500">Privacy Policy</span>
                        </div>

                        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                            <div className="space-y-12 md:col-span-8">
                                <section id="introduction">
                                    <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
                                        <span className="material-symbols-outlined text-primary">security</span>
                                        Introduction
                                    </h2>
                                    <p className="mb-4 leading-relaxed text-slate-600">
                                        Welcome to Zeb Food Bank. We are committed to protecting the privacy of our customers in <strong>Mingora, Islampur, and Marghazar</strong>. This Privacy Policy describes how we collect, use, and share information when you order our famous Burgers, Zingers, and Wings through our platform.
                                    </p>
                                </section>

                                <section id="data-collection">
                                    <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
                                        <span className="material-symbols-outlined text-primary">person_search</span>
                                        Information We Collect
                                    </h2>
                                    <div className="rounded-lg border border-primary/10 bg-white p-6 shadow-sm">
                                        <p className="mb-4 text-slate-600">To provide you with the best delivery experience, we collect:</p>
                                        <ul className="space-y-3">
                                            <li className="flex items-start gap-3">
                                                <span className="material-symbols-outlined mt-1 text-primary">check_circle</span>
                                                <span><strong>Personal Identifiers:</strong> Your full name, phone number, and email address.</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="material-symbols-outlined mt-1 text-primary">check_circle</span>
                                                <span><strong>Delivery Details:</strong> Specific address information for deliveries within Mingora, Islampur, and Marghazar.</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="material-symbols-outlined mt-1 text-primary">check_circle</span>
                                                <span><strong>Order History:</strong> Details of the food items you purchase, including burgers, zingers, and wings.</span>
                                            </li>
                                        </ul>
                                    </div>
                                </section>

                                <section id="how-we-use">
                                    <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
                                        <span className="material-symbols-outlined text-primary">settings_suggest</span>
                                        How We Use Your Information
                                    </h2>
                                    <p className="mb-4 leading-relaxed text-slate-600">
                                        Your data is used primarily to fulfill your orders and improve our service. This includes:
                                    </p>
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
                                            <h4 className="mb-1 font-bold">Order Fulfillment</h4>
                                            <p className="text-sm">Processing your burger and wing orders accurately and on time.</p>
                                        </div>
                                        <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
                                            <h4 className="mb-1 font-bold">Customer Support</h4>
                                            <p className="text-sm">Contacting you regarding delivery status or order issues.</p>
                                        </div>
                                    </div>
                                </section>

                                <section id="third-party">
                                    <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
                                        <span className="material-symbols-outlined text-primary">share</span>
                                        Third-Party Sharing
                                    </h2>
                                    <p className="mb-4 leading-relaxed text-slate-600">
                                        We do not sell your personal data. We only share information with:
                                    </p>
                                    <ul className="list-inside list-disc space-y-2 text-slate-600">
                                        <li><strong>Payment Processors:</strong> For secure online transactions.</li>
                                        <li><strong>Delivery Partners:</strong> Local riders for Cash on Delivery services.</li>
                                        <li><strong>Analytics:</strong> To understand how our website is used and improve our menu.</li>
                                    </ul>
                                </section>

                                <section id="rights">
                                    <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
                                        <span className="material-symbols-outlined text-primary">shield_person</span>
                                        Your Rights and Choices
                                    </h2>
                                    <div className="rounded-lg bg-slate-900 p-6 text-white">
                                        <p className="mb-4">You have the right to:</p>
                                        <div className="grid gap-4">
                                            <div className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-primary">visibility</span>
                                                <span>Access and view your personal data</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-primary">edit</span>
                                                <span>Request correction of inaccurate data</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-primary">delete</span>
                                                <span>Request deletion of your account and info</span>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            <div className="md:col-span-4">
                                <div className="sticky top-24 space-y-6">
                                    <div className="rounded-lg bg-primary p-6 shadow-lg">
                                        <h3 className="mb-2 text-lg font-bold text-slate-900">Need Help?</h3>
                                        <p className="mb-4 text-sm text-slate-800">
                                            Questions about your data or our privacy practices? Our team can help.
                                        </p>
                                        <Link className="flex w-full items-center justify-center gap-2 rounded bg-slate-900 px-4 py-3 font-bold text-white transition-colors hover:bg-slate-800" href={route('contact.us')}>
                                            <span className="material-symbols-outlined text-sm">mail</span>
                                            Contact Legal
                                        </Link>
                                    </div>

                                    <div className="rounded-lg border border-primary/20 p-6">
                                        <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
                                        <nav className="flex flex-col gap-3">
                                            {quickLinks.map((item) => (
                                                <a key={item.id} className="text-sm font-medium hover:text-primary" href={`#${item.id}`}>
                                                    {item.label}
                                                </a>
                                            ))}
                                        </nav>
                                    </div>

                                    <div className="overflow-hidden rounded-lg border border-primary/20">
                                        <div className="h-32 bg-slate-200">
                                            <img
                                                className="h-full w-full object-cover"
                                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZBtKSHRYTUKNbr5ECDwBxYAZ7RMobWqLv4fEVYxO8G-Oydx42V7E_2gF2XnSwQ5_inXS7yO3aAijkYjivw06M2WlmVfp6dHeQON_DxyNnMt4_0_V3QSoLRMWb_xE_uaFXHURrHvpZvCHRvZ4lDzrTcumns2i8p3lWYSyQBLYh3WUiY6Xuun7MAgiWWvZGZRzNhGoCt_Pl7B0AWodGZjwQ2X9AqZwqBbUPyuQY_TXAORsH66pHnnroDoDJhXhyutYN_7qvGpjVWeY"
                                                alt="Delivery map"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h4 className="text-sm font-bold">Serving Swat</h4>
                                            <p className="text-xs text-slate-500">Fast delivery in Mingora, Islampur and Marghazar.</p>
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
