import React from 'react';
import { Head } from '@inertiajs/inertia-react';

export default function Checkout() {
    return (
        <>
            <Head title="Checkout" />
            <div className="min-h-screen bg-background-light px-6 py-16 text-slate-900">
                <div className="mx-auto max-w-6xl rounded-[2rem] border border-primary/10 bg-white p-8 shadow-xl">
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Checkout</p>
                    <h1 className="mt-2 text-4xl font-extrabold">Finalize your order</h1>
                    <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                        <div className="rounded-2xl bg-slate-50 p-8 text-slate-500">Billing and delivery form placeholder.</div>
                        <div className="rounded-2xl bg-slate-900 p-8 text-white">Order summary placeholder.</div>
                    </div>
                </div>
            </div>
        </>
    );
}
