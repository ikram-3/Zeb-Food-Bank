import React from 'react';
import { Head, Link, useForm } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

export default function ForgotPassword({ auth, status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('password.email'));
    };

    return (
        <>
            <Head title="Forgot Password" />

            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header active="Home" auth={auth} showSearch={false} />

                <main className="flex flex-1 items-center justify-center px-6 py-10 lg:px-20">
                    <div className="grid w-full max-w-[1100px] items-center gap-12 overflow-hidden rounded-[2rem] border border-primary/10 bg-white/90 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-2">
                        <div className="relative hidden h-full min-h-[620px] lg:block">
                            <div className="absolute inset-0 z-10 bg-primary/20 mix-blend-multiply" />
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBK9-WJIFJbtc0MxbeDSbeshPmO69uIg6eTkWZ9msNfbdNqAoMfOohycWNcVHDNyj7ZFPqaWVKrlghN8yeLdQkxUm75N5LACRNwhkt3W0gUTEo06sJzRYCvfKedIgz2UqLJLIATtV8FVBdhiHd5CvCzKT27YXnWiFumJ3MOg53KtnPAO9LJsZwindkYDy6dfcrPEi68L5KgGyTE8b3uVgVT5yDgrCWPovH83_4f7_oa072FkPp7EtvjrekXBFSaLIivfTD0oQ54Eac')",
                                }}
                            />
                            <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary backdrop-blur">
                                    Step 1 of 3
                                </div>
                                <h1 className="mb-4 text-4xl font-extrabold leading-tight drop-shadow-lg">
                                    Recover your account
                                    <br />
                                    with email OTP
                                </h1>
                                <p className="text-lg font-medium text-white/90 drop-shadow-md">
                                    Enter your email and we will send a one-time verification code to begin resetting your password.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-8 lg:p-16">
                            <div className="mb-8">
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">
                                    Step 1 of 3
                                </div>
                                <h2 className="mb-3 text-3xl font-extrabold tracking-tight">Forgot your password?</h2>
                                <p className="text-slate-500">
                                    Enter the email linked to your account. We will send a secure 6-digit OTP for verification.
                                </p>
                            </div>

                            {status ? (
                                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                                    {status}
                                </div>
                            ) : null}

                            {errors.email ? (
                                <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                    {errors.email}
                                </div>
                            ) : null}

                            <form className="space-y-6" onSubmit={submit}>
                                <div className="space-y-2">
                                    <label className="ml-1 block text-sm font-bold text-slate-700" htmlFor="email">
                                        Email Address
                                    </label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-primary">
                                            mail
                                        </span>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            onChange={(event) => setData('email', event.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/50"
                                            placeholder="name@example.com"
                                            autoComplete="email"
                                            required
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <button
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-extrabold text-background-dark shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                                    type="submit"
                                    disabled={processing}
                                >
                                    <span>{processing ? 'Sending OTP...' : 'Send OTP'}</span>
                                    <span className="material-symbols-outlined">mark_email_read</span>
                                </button>
                            </form>

                            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <p className="text-sm text-slate-600">
                                    Remembered your password?
                                    <Link className="ml-1 font-bold text-primary hover:underline" href={route('login')}>
                                        Back to login
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer auth={auth} />
            </div>
        </>
    );
}
