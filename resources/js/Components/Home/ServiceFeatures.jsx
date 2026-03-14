import React from 'react';
import { serviceFeatures } from './content';

export default function ServiceFeatures() {
    return (
        <section className="py-16 bg-primary text-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-12">
                    {serviceFeatures.map((feature) => (
                        <div className="flex flex-col items-center text-center gap-4" key={feature.title}>
                            <div className="bg-white/20 p-4 rounded-full">
                                <span className="material-symbols-outlined text-4xl">{feature.icon}</span>
                            </div>
                            <h5 className="text-xl font-extrabold">{feature.title}</h5>
                            <p className="font-medium opacity-80">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
