import React from 'react';
import { categories } from './content';

export default function Categories() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h3 className="text-3xl font-extrabold">Popular Categories</h3>
                        <p className="text-slate-500 mt-2">What are you craving today?</p>
                    </div>
                    <a className="text-primary font-bold flex items-center gap-1 group" href="#">
                        See All
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                            arrow_forward
                        </span>
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <div className="group cursor-pointer" key={category.label}>
                            <div
                                className={`aspect-square bg-background-light rounded-lg flex flex-col items-center justify-center gap-4 border-2 transition-all ${
                                    category.active ? 'border-primary' : 'border-transparent group-hover:border-primary'
                                }`}
                            >
                                <div
                                    className={`p-4 rounded-full group-hover:scale-110 transition-transform ${
                                        category.active ? 'bg-primary text-slate-900' : 'bg-primary/10 text-primary'
                                    }`}
                                >
                                    <span className="material-symbols-outlined text-4xl">{category.icon}</span>
                                </div>
                                <span className="font-bold">{category.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
