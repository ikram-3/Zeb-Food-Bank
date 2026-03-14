import React from 'react';
import { Head, Link, useForm } from '@inertiajs/inertia-react';

const benefitCards = [
    {
        icon: 'history',
        title: 'Track Donations',
        text: 'Detailed history of your contributions for tax records.',
    },
    {
        icon: 'bolt',
        title: 'Quick Giving',
        text: 'One-click donations with saved payment methods.',
    },
    {
        icon: 'bar_chart',
        title: 'Impact Reports',
        text: 'See exactly how your funds are distributed locally.',
    },
    {
        icon: 'favorite',
        title: 'Personal Feed',
        text: 'Get updates from the specific programs you support.',
    },
];

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        terms: false,
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const setPassword = (value) => {
        setData('password', value);
        setData('password_confirmation', value);
    };

    const errorMessages = Object.values(errors || {});

    const inputClassName =
        'w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3.5 pl-11 pr-4 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary dark:text-slate-100';

    return (
        <>
            <Head title="Create Account | Zeb Food Bank" />

            <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
                <div className="layout-container flex min-h-screen flex-col">
                    <header className="flex items-center justify-between border-b border-primary/10 bg-white dark:bg-slate-900/50 px-6 py-4 md:px-20 lg:px-40">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center overflow-hidden rounded-lg border border-primary/30 bg-white">
                                <img alt="Zeb Food Bank Logo" className="h-full w-full object-cover" src="/images/logo.png" />
                            </div>
                            <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Zeb Food Bank</h2>
                        </Link>

                        <div className="flex items-center gap-4">
                            <p className="hidden text-sm text-slate-500 dark:text-slate-400 sm:block">Already have an account?</p>
                            <Link
                                className="rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-slate-900 transition-colors hover:bg-primary/20 dark:text-primary"
                                href={route('login')}
                            >
                                Log In
                            </Link>
                        </div>
                    </header>

                    <main className="flex flex-1 flex-col overflow-hidden lg:flex-row">
                        <section className="flex flex-1 flex-col justify-center px-6 py-12 md:px-20 lg:px-40">
                            <div className="max-w-[540px]">
                                <span className="mb-6 inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-primary">
                                    Join our mission
                                </span>
                                <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight md:text-5xl">
                                    Make a difference,
                                    <br />
                                    <span className="text-primary">one meal at a time.</span>
                                </h1>
                                <p className="mb-10 text-lg text-slate-600 dark:text-slate-400">
                                    Creating an account allows you to track your impact, manage recurring donations, and join a community of change-makers.
                                </p>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {benefitCards.map((card) => (
                                        <div
                                            key={card.title}
                                            className="flex flex-col gap-3 rounded-xl border border-primary/10 bg-white p-6 dark:bg-slate-800/50"
                                        >
                                            <div className="text-primary">
                                                <span className="material-symbols-outlined text-3xl">{card.icon}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900 dark:text-white">{card.title}</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">{card.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="flex flex-col justify-center border-l border-primary/10 bg-white p-8 shadow-2xl dark:bg-slate-900 lg:w-[480px] lg:p-12">
                            <div className="mb-8">
                                <h2 className="mb-2 text-2xl font-bold">Create Account</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Please fill in your details to get started.</p>
                            </div>

                            {errorMessages.length > 0 ? (
                                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                                    {errorMessages.map((message) => (
                                        <div key={message}>{message}</div>
                                    ))}
                                </div>
                            ) : null}

                            <form className="space-y-5" onSubmit={submit}>
                                <div className="space-y-2">
                                    <label className="ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="name">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                                            person
                                        </span>
                                        <input
                                            id="name"
                                            className={inputClassName}
                                            placeholder="John Doe"
                                            required
                                            type="text"
                                            value={data.name}
                                            autoComplete="name"
                                            onChange={(event) => setData('name', event.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="email">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                                            mail
                                        </span>
                                        <input
                                            id="email"
                                            className={inputClassName}
                                            placeholder="john@example.com"
                                            required
                                            type="email"
                                            value={data.email}
                                            autoComplete="username"
                                            onChange={(event) => setData('email', event.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="phone">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                                            call
                                        </span>
                                        <input
                                            id="phone"
                                            className={inputClassName}
                                            placeholder="+92 300 1234567"
                                            type="tel"
                                            value={data.phone}
                                            autoComplete="tel"
                                            onChange={(event) => setData('phone', event.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="password">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                                            lock
                                        </span>
                                        <input
                                            id="password"
                                            className={inputClassName}
                                            placeholder="********"
                                            required
                                            type="password"
                                            value={data.password}
                                            autoComplete="new-password"
                                            onChange={(event) => setPassword(event.target.value)}
                                        />
                                    </div>
                                    <p className="ml-1 mt-1 text-[10px] text-slate-400">
                                        Must be at least 8 characters with a mix of letters and numbers.
                                    </p>
                                </div>

                                <div className="flex items-start gap-3 py-2">
                                    <input
                                        checked={data.terms}
                                        className="mt-1 cursor-pointer rounded border-slate-300 text-primary focus:ring-primary"
                                        id="terms"
                                        required
                                        type="checkbox"
                                        onChange={(event) => setData('terms', event.target.checked)}
                                    />
                                    <label className="cursor-pointer text-xs leading-relaxed text-slate-500 dark:text-slate-400" htmlFor="terms">
                                        By creating an account, I agree to Zeb Food Bank&apos;s{' '}
                                        <a className="text-slate-900 underline dark:text-primary" href="#">
                                            Terms of Service
                                        </a>{' '}
                                        and{' '}
                                        <Link className="text-slate-900 underline dark:text-primary" href={route('privacy.policy')}>
                                            Privacy Policy
                                        </Link>
                                        .
                                    </label>
                                </div>

                                <button
                                    className="w-full rounded-xl bg-primary py-4 font-bold text-slate-900 shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                                    disabled={processing}
                                    type="submit"
                                >
                                    {processing ? 'Creating My Account...' : 'Create My Account'}
                                </button>

                                <div className="relative flex items-center py-4">
                                    <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                                    <span className="mx-4 flex-shrink text-xs font-bold uppercase tracking-widest text-slate-400">
                                        Or register with
                                    </span>
                                    <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                                        type="button"
                                    >
                                        <img
                                            alt="Google"
                                            className="h-5 w-5"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGMvQtCA8ZMgUMYVWwd7aWF2istdikawO-SUeeWd_48vtEWDMw6llrEwGETuhGaG5MciP-QKvlp6l5F07CCDMmXG3T4V_vq8iMN2IDlsY1mOcJ7VzdsPTuy4h8vg4Zhs2ZacsTCZIsB28TAN-GUg-Vq2VzeyCIpBG6louNqfVSvcDGjgZPfDqk1lexRdcUYlJ8EN0CPKra0RntPX0vzcenXzNBUv2dskZVb7S4edRIRG4VlpupmEx7e_dzARO84oUupqDhl6ypa2M"
                                        />
                                        <span className="text-sm font-semibold">Google</span>
                                    </button>
                                    <button
                                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                                        type="button"
                                    >
                                        <img
                                            alt="Facebook"
                                            className="h-5 w-5"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf03nPJSChHev9vG1td-erduNELLIxTGfjBTOMXAs8lI91fyrleziPRxofg9eQRKnnm0ci7GTXxojx0qmWKfPP9s2MUYW5S2m0mKaVXe8ozleGudavgTovVbGEPeoX2rPVmmsFAaVT2Vy2oyqRb305DRbtXKgtu6kcOzfdYyUdJdtHyHJdQZoIEhkN23R2vqrrdLTTN9z2OIlAyZrUbAlNzwMGaBqqSH69B0q3lYkb-wBi46PAyK3csasE10KnJGJa19NHJQXCKHM"
                                        />
                                        <span className="text-sm font-semibold">Facebook</span>
                                    </button>
                                </div>
                            </form>
                        </section>
                    </main>

                    <footer className="flex flex-col items-center justify-between gap-4 border-t border-primary/10 bg-white px-6 py-6 md:flex-row md:px-20 lg:px-40 dark:bg-slate-900/80">
                        <p className="text-xs text-slate-400">Copyright 2024 Zeb Food Bank. All rights reserved.</p>
                        <div className="flex gap-6">
                            <Link className="text-xs text-slate-400 transition-colors hover:text-primary" href={route('contact.us')}>
                                Contact Support
                            </Link>
                            <Link className="text-xs text-slate-400 transition-colors hover:text-primary" href={route('privacy.policy')}>
                                Privacy
                            </Link>
                            <Link className="text-xs text-slate-400 transition-colors hover:text-primary" href={route('contact.us')}>
                                Security
                            </Link>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
}
