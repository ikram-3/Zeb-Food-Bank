import React from 'react';
import { Head } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Hero from '@/Components/Home/Hero';
import Categories from '@/Components/Home/Categories';
import FeaturedProducts from '@/Components/Home/FeaturedProducts';
import ServiceFeatures from '@/Components/Home/ServiceFeatures';
import Footer from '@/Components/Home/Footer';

export default function Home(props) {
    return (
        <>
            <Head title="Zeb Food Bank | Best Fast Food in Swat">
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="zfb-page bg-background-light font-display text-slate-900">
                <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
                    <Header active="Home" auth={props.auth} />
                    <Hero />
                    <Categories />
                    <FeaturedProducts products={props.featuredProducts} />
                    <ServiceFeatures />
                    <Footer auth={props.auth} />
                </div>
            </div>
        </>
    );
}
