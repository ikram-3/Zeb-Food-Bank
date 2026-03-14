import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';

export default function ContactUs(props) {
    return (
        <>
            <Head title="Contact Us - Zeb Food Bank" />

            <div className="bg-background-light font-display text-slate-900 antialiased">
                <div className="layout-container flex h-full grow flex-col">
                    <Header active="Contact" auth={props.auth} />

                    <main className="flex-1">
                        <section className="relative h-72 w-full overflow-hidden md:h-96">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-qeB3DqCC1eIxqIWoaQTpywpIE98D1xuSud4AdOGzSg_g2ryXekzDKef2FS-y6Q5uD1XZ-rqQQorNZ48akLCCOgWH1FEdyloDebgNu4nebBNlvkp0yI1ljlrjdO5kvbL1buHo2L9YzST99kvyKNZ35eu6U5T5frobG0l4UydnmaZOC7n-VvYtgPj30hT3e3yMNbNHHQ_rVVABKZiAkcvM2-xtPkYkRVO79r7ubvA6AZ8STy5oORO1SFW52aLG05FJ_G941Dgt8g")',
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background-light via-background-dark/40 to-transparent" />
                            <div className="relative flex h-full flex-col justify-end px-6 pb-12 md:px-20">
                                <h1 className="mb-2 text-4xl font-black text-white drop-shadow-md md:text-6xl">Contact Us</h1>
                                <p className="max-w-2xl text-lg font-medium text-white/90 md:text-xl">
                                    Serving the hearts of Islampur, Swat, and beyond.
                                </p>
                            </div>
                        </section>

                        <section className="grid grid-cols-1 gap-12 px-6 py-16 md:px-20 lg:grid-cols-12">
                            <div className="rounded-xl border border-slate-100 bg-white p-8 shadow-sm lg:col-span-7">
                                <h2 className="mb-2 text-3xl font-bold">Get in Touch</h2>
                                <p className="mb-8 text-slate-500">
                                    Have a question or want to volunteer? Send us a message and we&apos;ll get back to you shortly.
                                </p>

                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-bold text-slate-700">Full Name</label>
                                            <input
                                                className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                                placeholder="John Doe"
                                                type="text"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-bold text-slate-700">Email Address</label>
                                            <input
                                                className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                                placeholder="support@zebfoodbank.com"
                                                type="email"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-bold text-slate-700">Phone Number</label>
                                            <input
                                                className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                                placeholder="+92 300 1234567"
                                                type="tel"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-bold text-slate-700">Subject</label>
                                            <input
                                                className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                                placeholder="How can we help?"
                                                type="text"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">Message</label>
                                        <textarea
                                            className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                            placeholder="Your message here..."
                                            rows="5"
                                        />
                                    </div>

                                    <button
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-10 py-4 font-bold text-slate-900 transition-all hover:shadow-xl md:w-auto"
                                        type="submit"
                                    >
                                        <span>Send Message</span>
                                        <span className="material-symbols-outlined">send</span>
                                    </button>
                                </form>
                            </div>

                            <div className="space-y-8 lg:col-span-5">
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 rounded-xl border border-primary/20 bg-primary/10 p-5">
                                        <div className="shrink-0 rounded-lg bg-primary p-3 text-slate-900">
                                            <span className="material-symbols-outlined">call</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold">Call Us</h4>
                                            <p className="text-slate-600">+92 300 1234567</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-5">
                                        <div className="shrink-0 rounded-lg bg-slate-100 p-3 text-primary">
                                            <span className="material-symbols-outlined">mail</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold">Email Us</h4>
                                            <p className="text-slate-600">support@zebfoodbank.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-5">
                                        <div className="shrink-0 rounded-lg bg-slate-100 p-3 text-primary">
                                            <span className="material-symbols-outlined">location_on</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold">Visit Us</h4>
                                            <p className="text-slate-600">Main Bazaar, Islampur, Swat, KPK</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-slate-900 p-8 text-white">
                                    <h4 className="mb-4 flex items-center gap-2 text-xl font-bold">
                                        <span className="material-symbols-outlined text-primary">public</span>
                                        Service Areas
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        <span className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium">Islampur</span>
                                        <span className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium">Mingora</span>
                                        <span className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium">Marghazar</span>
                                    </div>
                                </div>

                                <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200">
                                    <div
                                        className="absolute inset-0 flex items-center justify-center bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuASPo7jdvbltNKa6AOnkJuCMWV1O6niwN1DGDL5Zv4GKWyX5eIO8fPuRcD9D0PPdZQj657k9hBDBVXpnXRWYFSnbe9mXP7srBMCeHx_b0dCnjJUGJvVDKyQhmc4u5cchmFU461ttNDL22XErACsF6ZCuG1VIykN-ygXooFoft07KQjtrFf_lp8bL_aYMMuydVm4Af9ZRFFYbJ-ZD8bIqCDWZJTUlTUxP_QrcoCy44Ag63KK0qs58STnqeNZ_C45f9MbIR1jQ5RAynQ')",
                                        }}
                                    >
                                        <div className="relative flex flex-col items-center">
                                            <span className="material-symbols-outlined text-5xl text-red-500 drop-shadow-lg">location_on</span>
                                            <span className="mt-1 rounded-full bg-white px-3 py-1 text-xs font-bold shadow-md">Islampur</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="bg-primary/10 px-6 py-20 md:px-20">
                            <div className="mx-auto max-w-4xl text-center">
                                <span className="material-symbols-outlined mb-6 text-6xl text-primary">format_quote</span>
                                <h3 className="mb-8 text-2xl font-bold italic leading-tight text-slate-800 md:text-4xl">
                                    "Feeding the hungry is the highest form of service. We are dedicated to ensuring no family in Swat
                                    goes to bed without a meal."
                                </h3>
                                <div className="flex items-center justify-center gap-4">
                                    <div
                                        className="size-16 rounded-full border-4 border-primary bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCDCPfqf8Ef7-dVSVhN0mrlCebaDx5UYTPak4rnCqhHM8NUvUXlNzlePHyvRrHvhv9I-RC7xMhXd9dzGhsmSTcx3jpv5lpCdy1qmj4-9TP_rSS_Vss14xb6dgR-mH2iQF_YYhZUBQBF6iJFBx7iGlZUkn_oZbKIBNM4MbEcZ030KERjStl2Dx6AQcoO5jnUekcCDa0Px7akG0A4rrE1Kl2RrEQolNH9mk8u0PawpN403Yl53ueBikLFtsk7zUaB58487T5pZN1VBoM")',
                                        }}
                                    />
                                    <div className="text-left">
                                        <p className="text-lg font-bold">Zeb Khan</p>
                                        <p className="text-slate-500">Founder, Zeb Food Bank</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </main>

                    <footer className="bg-slate-900 px-6 pb-8 pt-16 text-white md:px-20">
                        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-4">
                            <div>
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex size-8 items-center justify-center rounded bg-primary text-slate-900">
                                        <span className="material-symbols-outlined text-xl">volunteer_activism</span>
                                    </div>
                                    <h2 className="text-xl font-bold tracking-tight">Zeb Food Bank</h2>
                                </div>
                                <p className="mb-6 leading-relaxed text-slate-400">
                                    Providing nutritious food and hope to families across Islampur and Swat Valley since 2020.
                                </p>
                                <div className="flex gap-4">
                                    <a className="flex size-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-primary hover:text-slate-900" href="#">
                                        <span className="material-symbols-outlined text-xl">social_leaderboard</span>
                                    </a>
                                    <a className="flex size-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-primary hover:text-slate-900" href="#">
                                        <span className="material-symbols-outlined text-xl">alternate_email</span>
                                    </a>
                                    <a className="flex size-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-primary hover:text-slate-900" href="#">
                                        <span className="material-symbols-outlined text-xl">camera</span>
                                    </a>
                                </div>
                            </div>

                            <div>
                                <h4 className="mb-6 text-lg font-bold">Quick Links</h4>
                                <ul className="space-y-4 text-slate-400">
                                    <li><Link className="transition-colors hover:text-primary" href={route('about.us')}>Our Mission</Link></li>
                                    <li><Link className="transition-colors hover:text-primary" href={route('menu.page')}>Bulk Menu</Link></li>
                                    <li><a className="transition-colors hover:text-primary" href="#">Volunteer</a></li>
                                    <li><Link className="transition-colors hover:text-primary" href={route('privacy.policy')}>Donation Transparency</Link></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-6 text-lg font-bold">Support Us</h4>
                                <ul className="space-y-4 text-slate-400">
                                    <li><a className="transition-colors hover:text-primary" href="#">Cash Donation</a></li>
                                    <li><a className="transition-colors hover:text-primary" href="#">Food Donation</a></li>
                                    <li><a className="transition-colors hover:text-primary" href="#">Corporate Partnership</a></li>
                                    <li><a className="transition-colors hover:text-primary" href="#">Community Hubs</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-6 text-lg font-bold">Newsletter</h4>
                                <p className="mb-4 text-slate-400">Stay updated with our latest impacts.</p>
                                <div className="flex flex-col gap-3">
                                    <input className="rounded-lg border-slate-700 bg-slate-800 px-4 py-2 focus:ring-primary" placeholder="Your Email" type="email" />
                                    <button className="rounded-lg bg-primary py-2 font-bold text-slate-900 transition-all hover:brightness-110" type="button">
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row">
                            <p>© 2024 Zeb Food Bank Islampur. All rights reserved.</p>
                            <div className="flex gap-6">
                                <Link className="hover:text-slate-300" href={route('privacy.policy')}>Privacy Policy</Link>
                                <Link className="hover:text-slate-300" href={route('menu.page')}>Bulk Menu</Link>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
}

