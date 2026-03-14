import React from 'react';

export default function FeaturedProducts({ products = [] }) {
    if (!products.length) {
        return null;
    }

    return (
        <section className="py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h3 className="mb-12 text-3xl font-extrabold">Chef&apos;s Recommendations</h3>
                <div className="grid gap-8 md:grid-cols-3">
                    {products.map((product) => (
                        <div className="zfb-card group overflow-hidden rounded-lg" key={product.id}>
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    alt={product.name}
                                    className="zfb-card-image h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={product.image_url || '/images/logo.png'}
                                />
                                {product.badge_text ? (
                                    <div
                                        className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-black uppercase ${
                                            product.badge_tone === 'danger'
                                                ? 'bg-red-500 text-white'
                                                : product.badge_tone === 'success'
                                                  ? 'bg-emerald-500 text-white'
                                                  : 'bg-primary text-slate-900'
                                        }`}
                                    >
                                        {product.badge_text}
                                    </div>
                                ) : null}
                            </div>
                            <div className="p-6">
                                <div className="mb-2 flex items-start justify-between">
                                    <h4 className="text-xl font-extrabold">{product.name}</h4>
                                    <span className="font-bold text-primary">{product.price_label}</span>
                                </div>
                                <p className="mb-6 text-sm text-slate-500">{product.description}</p>
                                <button className="flex w-full items-center justify-center gap-2 rounded-full bg-primary/10 py-3 font-bold text-slate-900 transition-colors hover:bg-primary">
                                    <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
