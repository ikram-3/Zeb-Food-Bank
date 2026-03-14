import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

export default function Login({ auth, canResetPassword, status }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    const errorMessages = Object.values(errors || {});

    return (
        <>
            <Head title="Login" />

            <div className="min-h-screen bg-background-light font-display text-slate-900">
                <Header active="Home" auth={auth} showSearch={false} />

                <main className="flex flex-1 items-center justify-center px-6 py-10 lg:px-20">
                    <div className="grid w-full max-w-[1100px] items-center gap-12 overflow-hidden rounded-[2rem] border border-primary/10 bg-white/90 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-2">
                        <div className="relative hidden h-full min-h-[600px] lg:block">
                            <div className="absolute inset-0 z-10 bg-primary/20 mix-blend-multiply" />
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBh4r4eSTGoF_dujujcbK0v_STzY4nSC5AxbYgqH3s4RFqtvNvdWWWpQ5UbpkzVZTLBfUHqWWaDSE_hCx9ytlikrudypH2o4_R2IHZq0bA_3xe2lFGdIBoY9TE0ISy-Sxf2ncwzipYQRJ4Cebnujh2pUa6ka79LMSvjV5W7FxnHNFLlBTn7TMl300wPPaEuiUnkyfJfuCaZ4FpXWfoix9Q7mb8anXyQAJHetj-GjXRkmZa4TlK3nAL5fOYgHXIY8WRyx5e0JuHC11E')",
                                }}
                            />
                            <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
                                <h1 className="mb-4 text-4xl font-extrabold leading-tight drop-shadow-lg">
                                    Feeding Hope,
                                    <br />
                                    Strengthening Community
                                </h1>
                                <p className="text-lg font-medium text-white/90 drop-shadow-md">
                                    Join our mission to eliminate hunger in our neighborhoods. Every login moves the work forward.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-8 lg:p-16">
                            <div className="mb-10">
                                <h2 className="mb-3 text-3xl font-extrabold tracking-tight">Welcome Back</h2>
                                <p className="text-slate-500">Please enter your credentials to access your account.</p>
                            </div>

                            {status ? (
                                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                                    {status}
                                </div>
                            ) : null}

                            {errorMessages.length ? (
                                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                    {errorMessages.map((message) => (
                                        <div key={message}>{message}</div>
                                    ))}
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
                                            autoComplete="username"
                                            required
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="ml-1 flex items-center justify-between">
                                        <label className="block text-sm font-bold text-slate-700" htmlFor="password">
                                            Password
                                        </label>
                                        {canResetPassword ? (
                                            <Link className="text-sm font-semibold text-primary hover:underline" href={route('password.request')}>
                                                Forgot password?
                                            </Link>
                                        ) : null}
                                    </div>
                                    <div className="group relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-primary">
                                            lock
                                        </span>
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={data.password}
                                            onChange={(event) => setData('password', event.target.value)}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/50"
                                            placeholder="********"
                                            autoComplete="current-password"
                                            required
                                        />
                                        <button
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                                            type="button"
                                            onClick={() => setShowPassword((value) => !value)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 px-1">
                                    <input
                                        id="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(event) => setData('remember', event.target.checked)}
                                        className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                                    />
                                    <label className="cursor-pointer text-sm font-medium text-slate-600" htmlFor="remember">
                                        Remember me for 30 days
                                    </label>
                                </div>

                                <button
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-extrabold text-background-dark shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                                    type="submit"
                                    disabled={processing}
                                >
                                    <span>{processing ? 'Signing In...' : 'Sign In'}</span>
                                    <span className="material-symbols-outlined">login</span>
                                </button>

                                <div className="relative py-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-200" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-white px-4 font-medium tracking-widest text-slate-400">Or continue with</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 transition-colors hover:bg-slate-50" type="button">
                                        <svg className="h-5 w-5" viewBox="0 0 24 24">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                        </svg>
                                        <span className="text-sm font-bold">Google</span>
                                    </button>

                                    <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 transition-colors hover:bg-slate-50" type="button">
                                        <span className="material-symbols-outlined text-blue-600">social_leaderboard</span>
                                        <span className="text-sm font-bold">Facebook</span>
                                    </button>
                                </div>
                            </form>

                            <div className="mt-10 text-center">
                                <p className="font-medium text-slate-600">
                                    Don&apos;t have an account yet?
                                    <Link className="ml-1 font-bold text-primary hover:underline" href={route('register')}>
                                        Register as a Volunteer or Donor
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
