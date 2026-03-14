import React from 'react';
import { Link } from '@inertiajs/inertia-react';

export default function Hero() {
    return (
        <section className="relative py-12 lg:py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="zfb-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold">
                            <span className="material-symbols-outlined text-sm">delivery_dining</span>
                            Free Delivery in Mingora, Islampur and Marghazar
                        </div>

                        <h2 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                            Taste the <span className="text-primary">Best</span> in Swat!
                        </h2>

                        <p className="text-lg text-slate-600 max-w-lg">
                            From crispy Zingers to signature spicy wings, we bring premium fast food straight to your
                            doorstep. Freshly made, every single time.
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2 max-w-xl">
                            <div className="rounded-2xl border border-primary/15 bg-white/80 px-4 py-4 shadow-sm">
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Visit Our Store</p>
                                <p className="mt-2 text-sm font-bold text-slate-900">Main Road, Islampur, Swat</p>
                                <p className="mt-1 text-sm text-slate-500">Dine in, pick up, or plan a family stop on your way through the valley.</p>
                            </div>
                            <div className="rounded-2xl border border-primary/15 bg-white/80 px-4 py-4 shadow-sm">
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Open Daily</p>
                                <p className="mt-2 text-sm font-bold text-slate-900">10:00 AM to 11:00 PM</p>
                                <p className="mt-1 text-sm text-slate-500">Fast service, comfortable seating, and fresh food throughout the day.</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link href={route('order.now')} className="zfb-btn-primary px-8 py-4 rounded-full font-extrabold text-lg">
                                Explore Menu
                            </Link>
                            <Link href={route('visit.us')} className="zfb-btn-outline px-8 py-4 rounded-full font-extrabold text-lg">
                                Visit Us
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 rounded-full blur-3xl" />
                        <img
                            alt="Delicious Burger"
                            className="rounded-xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 w-full object-cover aspect-[4/3]"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfP3LRNsqdO_AADC6uqAwyzKrd6dm3ba73jLZjpjPwbLIVI-ATXrYwABd0wSnoRLBwJH5fMslG-p4QMwr8vwFr3IFqiL884vUp29Xqi-dzMiJbXVIIL2cb2e3CbSyKES-YKvLWuVT3iNrAXhNaGfQJc_7zurcBx9wlUxwu4qcKlf84duQhJScqvO8JMagBI54mvG-8_e2rraGC5OMEU0StOFgRNkJEZEKQdl3UfpGFuJh6zrIQDr2W534Rhw0ZXI3AMDD9daOMRKc"
                        />
                        <div className="absolute -bottom-6 left-6 right-6 rounded-[1.75rem] border border-white/70 bg-white/88 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.14)] backdrop-blur">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">Store Experience</p>
                                    <p className="mt-2 text-base font-extrabold text-slate-900">Dine in with mountain-town comfort and fast kitchen service.</p>
                                </div>
                                <Link
                                    href={route('visit.us')}
                                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                                >
                                    <span className="material-symbols-outlined text-[18px]">storefront</span>
                                    Explore the location
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
