import React from 'react';
import { Head, Link, useForm } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

export default function VerifyResetOtp({ auth, emailLabel = '', status }) {
    const { data, setData, post, processing, errors } = useForm({
        otp: '',
    });
    const resendForm = useForm({});

    const submit = (event) => {
        event.preventDefault();
        post(route('password.otp.check'));
    };

    const resendOtp = (event) => {
        event.preventDefault();
        resendForm.post(route('password.email'));
    };

    return (
        <>
            <Head title="Verify OTP" />

            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header active="Home" auth={auth} showSearch={false} />

                <main className="flex flex-1 items-center justify-center px-6 py-10 lg:px-20">
                    <div className="grid w-full max-w-[1100px] items-center gap-12 overflow-hidden rounded-[2rem] border border-primary/10 bg-white/90 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-2">
                        <div className="relative hidden h-full min-h-[620px] lg:block">
                            <div className="absolute inset-0 z-10 bg-slate-950/40" />
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-qeB3DqCC1eIxqIWoaQTpywpIE98D1xuSud4AdOGzSg_g2ryXekzDKef2FS-y6Q5uD1XZ-rqQQorNZ48akLCCOgWH1FEdyloDebgNu4nebBNlvkp0yI1ljlrjdO5kvbL1buHo2L9YzST99kvyKNZ35eu6U5T5frobG0l4UydnmaZOC7n-VvYtgPj30hT3e3yMNbNHHQ_rVVABKZiAkcvM2-xtPkYkRVO79r7ubvA6AZ8STy5oORO1SFW52aLG05FJ_G941Dgt8g')",
                                }}
                            />
                            <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary backdrop-blur">
                                    Step 2 of 3
                                </div>
                                <h1 className="mb-4 text-4xl font-extrabold leading-tight drop-shadow-lg">
                                    Check your inbox and
                                    <br />
                                    verify the OTP
                                </h1>
                                <p className="text-lg font-medium text-white/90 drop-shadow-md">
                                    We sent a 6-digit security code to your email. Enter it here to continue resetting your password.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-8 lg:p-16">
                            <div className="mb-8">
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">
                                    Step 2 of 3
                                </div>
                                <h2 className="mb-3 text-3xl font-extrabold tracking-tight">Verify your OTP</h2>
                                <p className="text-slate-500">
                                    Enter the code sent to <span className="font-bold text-slate-800">{emailLabel}</span>.
                                </p>
                            </div>

                            {status ? (
                                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                                    {status}
                                </div>
                            ) : null}

                            {errors.otp ? (
                                <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                    {errors.otp}
                                </div>
                            ) : null}

                            <form className="space-y-6" onSubmit={submit}>
                                <div className="space-y-2">
                                    <label className="ml-1 block text-sm font-bold text-slate-700" htmlFor="otp">
                                        6-Digit OTP
                                    </label>
                                    <input
                                        id="otp"
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={6}
                                        value={data.otp}
                                        onChange={(event) => setData('otp', event.target.value.replace(/\D/g, '').slice(0, 6))}
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center text-3xl font-extrabold tracking-[0.5em] text-slate-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/40"
                                        placeholder="000000"
                                        autoFocus
                                        required
                                    />
                                    <p className="text-xs text-slate-500">The OTP is valid for 10 minutes.</p>
                                </div>

                                <button
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-extrabold text-background-dark shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                                    type="submit"
                                    disabled={processing}
                                >
                                    <span>{processing ? 'Verifying...' : 'Verify OTP'}</span>
                                    <span className="material-symbols-outlined">verified</span>
                                </button>
                            </form>

                            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <p className="text-sm text-slate-600">Did not receive the code?</p>
                                <div className="mt-3 flex flex-wrap items-center gap-3">
                                    <button
                                        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800 disabled:opacity-60"
                                        type="button"
                                        onClick={resendOtp}
                                        disabled={resendForm.processing}
                                    >
                                        {resendForm.processing ? 'Sending...' : 'Resend OTP'}
                                    </button>
                                    <Link className="text-sm font-semibold text-primary hover:underline" href={route('password.request')}>
                                        Use another email
                                    </Link>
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
