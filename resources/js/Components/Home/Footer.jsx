import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/inertia-react';

export default function Footer({ auth }) {
    const accountHref = auth?.user ? route('dashboard') : route('login');
    const [subscriptionMessage, setSubscriptionMessage] = useState('');
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
    });

    const subscribe = (event) => {
        event.preventDefault();
        setSubscriptionMessage('');

        post(route('newsletter.subscribe'), {
            preserveScroll: true,
            onSuccess: () => {
                setSubscriptionMessage('You are subscribed. Check your inbox for the confirmation email.');
                reset('email');
            },
        });
    };

    return (
        <footer className="bg-slate-900 px-6 py-16 text-slate-300 md:px-12 lg:px-24">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-primary/30 bg-white">
                                <img alt="Zeb Food Bank Logo" className="h-full w-full object-cover" src="/images/logo.png" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">Zeb Food Bank</span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400">
                            Providing quality food services and essential community support across Islampur, Swat. Our mission is to
                            ensure no one in our community goes to bed hungry.
                        </p>
                        <div className="mt-2 flex gap-4">
                            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-primary hover:text-slate-900" href="#">
                                <span className="material-symbols-outlined text-xl">social_leaderboard</span>
                            </a>
                            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-primary hover:text-slate-900" href="#">
                                <span className="material-symbols-outlined text-xl">share</span>
                            </a>
                            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-primary hover:text-slate-900" href="#">
                                <span className="material-symbols-outlined text-xl">public</span>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-lg font-semibold text-white">Quick Links</h3>
                        <ul className="flex flex-col gap-4">
                            <li>
                                <Link className="flex items-center gap-2 text-sm transition-colors hover:text-primary" href={route('order.now')}>
                                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                                    Product
                                </Link>
                            </li>
                            <li>
                                <Link className="flex items-center gap-2 text-sm transition-colors hover:text-primary" href={route('menu.page')}>
                                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                                    Bulk Menu
                                </Link>
                            </li>
                            <li>
                                <Link className="flex items-center gap-2 text-sm transition-colors hover:text-primary" href={route('visit.us')}>
                                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                                    Visit Us
                                </Link>
                            </li>
                            <li>
                                <Link className="flex items-center gap-2 text-sm transition-colors hover:text-primary" href={accountHref}>
                                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                                    My Orders
                                </Link>
                            </li>
                            <li>
                                <Link className="flex items-center gap-2 text-sm transition-colors hover:text-primary" href={route('support')}>
                                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                                    Help and Support
                                </Link>
                            </li>
                            <li>
                                <Link className="flex items-center gap-2 text-sm transition-colors hover:text-primary" href={route('privacy.policy')}>
                                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-lg font-semibold text-white">Contact Us</h3>
                        <ul className="flex flex-col gap-5">
                            <li className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-primary">location_on</span>
                                <span className="text-sm">Main Road, Islampur, Swat, Pakistan</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">call</span>
                                <span className="text-sm">+92 300 1234567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">mail</span>
                                <span className="text-sm">support@zebfoodbank.com</span>
                            </li>
                        </ul>
                        <div className="mt-6">
                            <img
                                className="h-24 w-full rounded-lg object-cover grayscale opacity-50 transition-opacity hover:opacity-100"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTQK0EvGlYECFzH4vcOP9S6SMT_Re5bhYsW4fy-e40vXdaEmhpkysV9DVPWhiyrNsVryKdEFpkziXu2EpDJWZIAP5C5P7W6kQvgNlAre8V485Jb2RxAz3nGDO5YGdFTF5mi3SkA2fE35ZxrTAcmX4zJEQxalyb9TJSV5WBeKjqDNXrCVOEXr8-QbaUW8fYo80L36mVsuNeamXTOQ77pT8Lmb0YDNFgysU0Estyoere1BhwCCRnipZlWKlDaRWv7O_tzlmcTnThZPw"
                                alt="Map"
                            />
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-lg font-semibold text-white">Payment Methods</h3>
                        <div className="mb-8 grid grid-cols-2 gap-3">
                            <div className="flex cursor-default flex-col items-center justify-center rounded-lg border border-slate-700 bg-slate-800 p-3 transition-colors hover:border-primary">
                                <span className="material-symbols-outlined mb-1 text-primary">payments</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">Cash on Delivery</span>
                            </div>
                            <div className="flex cursor-default flex-col items-center justify-center rounded-lg border border-slate-700 bg-slate-800 p-3 transition-colors hover:border-primary">
                                <span className="material-symbols-outlined mb-1 text-primary">credit_card</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">Online Payment</span>
                            </div>
                        </div>

                        <h3 className="mb-4 text-sm font-semibold text-white">Subscribe to our news</h3>
                        <form className="flex gap-2" onSubmit={subscribe}>
                            <input
                                className="w-full rounded-lg border-none bg-slate-800 px-4 py-2 text-sm text-slate-100 focus:ring-1 focus:ring-primary"
                                placeholder="Email address"
                                type="email"
                                value={data.email}
                                onChange={(event) => setData('email', event.target.value)}
                            />
                            <button className="rounded-lg bg-primary px-4 py-2 font-bold text-slate-900 transition-colors hover:bg-yellow-400 disabled:opacity-60" disabled={processing} type="submit">
                                <span className="material-symbols-outlined text-sm">send</span>
                            </button>
                        </form>
                        {errors.email ? <p className="mt-2 text-xs text-rose-400">{errors.email}</p> : null}
                        {subscriptionMessage ? <p className="mt-2 text-xs text-emerald-300">{subscriptionMessage}</p> : null}
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 md:flex-row">
                    <p className="text-sm text-slate-500">
                        Copyright 2024 <span className="text-primary">Zeb Food Bank</span>. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-slate-500">
                        <Link className="transition-colors hover:text-white" href={route('privacy.policy')}>
                            Privacy Policy
                        </Link>
                        <Link className="transition-colors hover:text-white" href={route('contact.us')}>
                            Contact
                        </Link>
                        <Link className="transition-colors hover:text-white" href={route('visit.us')}>
                            Visit Us
                        </Link>
                        <Link className="transition-colors hover:text-white" href={route('menu.page')}>
                            Bulk Menu
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
