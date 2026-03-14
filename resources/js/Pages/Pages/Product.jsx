import React from 'react';
import { Head } from '@inertiajs/inertia-react';

export default function Product() {
    return (
        <>
            <Head title="Product" />
            <div className="min-h-screen bg-background-light px-6 py-16 text-slate-900">
                <div className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] border border-primary/10 bg-white p-8 shadow-xl lg:grid-cols-2">
                    <div className="min-h-[420px] rounded-[1.5rem] bg-gradient-to-br from-primary/40 via-amber-100 to-white" />
                    <div className="flex flex-col justify-center">
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Featured Product</p>
                        <h1 className="mt-3 text-4xl font-extrabold">Product details page</h1>
                        <p className="mt-4 text-base text-slate-600">
                            This page was converted into a valid React component so the build can succeed. Replace this with your
                            real product template when you are ready.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
