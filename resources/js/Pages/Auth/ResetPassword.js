import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

export default function ResetPassword({ auth, emailLabel = '', status }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('password.update'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Create New Password" />

            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header active="Home" auth={auth} showSearch={false} />

                <main className="flex flex-1 items-center justify-center px-6 py-10 lg:px-20">
                    <div className="grid w-full max-w-[1100px] items-center gap-12 overflow-hidden rounded-[2rem] border border-primary/10 bg-white/90 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-2">
                        <div className="relative hidden h-full min-h-[620px] lg:block">
                            <div className="absolute inset-0 z-10 bg-slate-950/45" />
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFnU02C7z7PLsZZ8HSAFZgZj7ytgh20pJJN-kvUcsRh1hhXWD7P0MZV8zkbOGH3o7Hn6KlVrJg5-7u6afro9fxoyo24E2a9CDAh47-Lenrcc9f4rBw4pPwNu4sSpq81uq9hC3qgolaMITP9XW7lqpKgI5r5XFCwRWHPqQF3P7ODvKTP-9n2-b4qCCYPsyAV_IgnTbfgu-iWpTjIwqnTpW-I-9cJLRzTAvYlX-hEFZL_CYO6N0gBE3tZ6PF4Uq2efjnxTWXaWvcq6w')",
                                }}
                            />
                            <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary backdrop-blur">
                                    Step 3 of 3
                                </div>
                                <h1 className="mb-4 text-4xl font-extrabold leading-tight drop-shadow-lg">
                                    Create a strong new
                                    <br />
                                    password
                                </h1>
                                <p className="text-lg font-medium text-white/90 drop-shadow-md">
                                    Your OTP is verified. Set a new password and confirm it to finish securing the account.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-8 lg:p-16">
                            <div className="mb-8">
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">
                                    Step 3 of 3
                                </div>
                                <h2 className="mb-3 text-3xl font-extrabold tracking-tight">Set your new password</h2>
                                <p className="text-slate-500">
                                    Resetting password for <span className="font-bold text-slate-800">{emailLabel}</span>.
                                </p>
                            </div>

                            {status ? (
                                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                                    {status}
                                </div>
                            ) : null}

                            {(errors.password || errors.password_confirmation) ? (
                                <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                    {errors.password || errors.password_confirmation}
                                </div>
                            ) : null}

                            <form className="space-y-6" onSubmit={submit}>
                                <div className="space-y-2">
                                    <label className="ml-1 block text-sm font-bold text-slate-700" htmlFor="password">
                                        New Password
                                    </label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-primary">
                                            lock
                                        </span>
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            value={data.password}
                                            onChange={(event) => setData('password', event.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/50"
                                            placeholder="Enter your new password"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                                            type="button"
                                            onClick={() => setShowPassword((value) => !value)}
                                        >
                                            <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="ml-1 block text-sm font-bold text-slate-700" htmlFor="password_confirmation">
                                        Confirm Password
                                    </label>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-primary">
                                            verified_user
                                        </span>
                                        <input
                                            id="password_confirmation"
                                            type={showConfirmation ? 'text' : 'password'}
                                            value={data.password_confirmation}
                                            onChange={(event) => setData('password_confirmation', event.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/50"
                                            placeholder="Re-enter your new password"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                                            type="button"
                                            onClick={() => setShowConfirmation((value) => !value)}
                                        >
                                            <span className="material-symbols-outlined">{showConfirmation ? 'visibility_off' : 'visibility'}</span>
                                        </button>
                                    </div>
                                    <p className="text-xs text-slate-500">Use at least 8 characters with a mix of letters and numbers.</p>
                                </div>

                                <button
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-extrabold text-background-dark shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                                    type="submit"
                                    disabled={processing}
                                >
                                    <span>{processing ? 'Updating Password...' : 'Update Password'}</span>
                                    <span className="material-symbols-outlined">lock_reset</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </main>

                <Footer auth={auth} />
            </div>
        </>
    );
}
