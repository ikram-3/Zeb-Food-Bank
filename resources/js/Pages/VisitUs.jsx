import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

const galleryImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuASUVSbUVZkjpMS_WN3EcCnnd-CS0illBO7_1iwiUZse2w6pT0nQxxcmBSBWClNg7ycw_ilNyd_kHTnDCQOShSjWkFHKhSirEfYlt-NyANcB0ivDsP14b56UfVZkrNT0A7Px8CjPXZP7QLt49yhx1xlAr7wrxTiFIQlv32Fs--KzkZM642T5NvCW0LIfvmnVnQNEWtiGS7FWDMPqG1GjzacZb2rD6ZEYTYGAAoQbcDKfGYE8g61DLlpD1yBFBRNxqjR5SR2smcZL0k',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBDSCFJP-BXsnciX2BVKLWZiNDtRIe9qZyrdU-PoRS5phRReo6VukXLrcbRAQGnZBHttyxSD_jQLfXVsXY2emmnAbNyFtp46iSGM-M3TfDJlU26FLhOmGWAWC61_ziInwx6GRVTFIT6KyCZq4uBBb3QAKfRXwz7Tjjvg2IH5mS7TaT5h1nBDTAmDU8W2hnxLsDvVyU5-70JZVyXO7ejsKqvPexqSdrSUnM5BtZEwF6Fijk7-IELuF-_5I01vCV0bHxcFnY2x4SfG5U',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDxadO6srP2cp6CYFWM9ZEXkgunnHCV9bAQ3SZ1bGm6ASd1E-S4BP9AxruubM0dcN3ohSQ-bEE1zMXUvBBrNfi2hwAT8VlViejTxGkFQsfJzxqAtI5rEiNqIiLsEvXI6-1r4TraY1T9DHoVStLhhqf7TUsXxycy5CFCryDZ1f-TSWwhIVwE-60AkR_BPlAcQGPsVOjSubRGac3thqEPJa5MnE0g1rj6wNYlK3o8sfUJJqVOAUGxZJMSAGBJBHWmBs-Y0NCgkJWdidY',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCChYYunDQrs4jldvycBXy9pz2pV9Y5NJnd3KRri_imeDnKa4j9qW893eo6ADRxBWbsumdHoyqIR0Fc9_yacgGYwXQ2oFGDnFiclZx3KKzF3Xbl6T_AQk_BYVm6htH-vnEViyZNQpE6yeSCBB_HFSxBQHQeKwkb7wuALq_JdnlIhu27Qsce8qZckbJXgbjIVZphDW37rXXIpFRo-vYc_pWf2lLEVkAv75uJkMmLMEdPhw0tCmT-zyDB9Q7gYzBsH3DquX-WDAIhX78',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAapLs6o2nu5x9GRrxZNmnfxwrEXsT6nWluP2F85wL7Xvt3pqGwHfvelZvdLHhbmdymL-r96hRWfJcQ4upGkCsbJ45eqn_uCb6OtUVwFFHtDhDymiYE8Rs1TtrQOCoJMsKvFqt6IUH7_Yz5Q0JmJVfzJzXZuCIXwHtPih54TUCWW5R7fGVHoyN1qmRZBJhTakvgOmmdUWWo7ZIsAo8EcN2gXyxmlKcs-tSjQGMyhctJULIQ0fWaIIa5vuJlzjQm_qXRsNePpND-HMg',
];

const services = [
    {
        icon: 'chair',
        title: 'Comfortable Seating',
        description: 'Ergonomic furniture and cozy booths for family dinners or quick solo bites.',
    },
    {
        icon: 'clean_hands',
        title: 'Clean Environment',
        description: 'Pristine hygiene standards maintained throughout the day for your peace of mind.',
    },
    {
        icon: 'bolt',
        title: 'Fast Service',
        description: 'Our kitchen and front-of-house team keep orders moving without sacrificing quality.',
    },
    {
        icon: 'restaurant',
        title: 'Fresh Ingredients',
        description: 'Locally sourced items and consistent prep standards keep every meal dependable.',
    },
];

export default function VisitUs({ auth }) {
    return (
        <>
            <Head title="Visit Us - Zeb Food Bank" />

            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light font-display text-slate-900">
                <Header active="Visit Us" auth={auth} />

                <main className="flex-1">
                    <section className="px-6 py-8 md:px-20">
                        <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-[2rem] bg-slate-900 p-8 text-center">
                            <div className="absolute inset-0 opacity-60">
                                <img
                                    alt="Exterior view of Zeb Food Bank"
                                    className="h-full w-full object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA98dsj8uKfqnDP9Knr4091ddh_zlQOrn-_3w7BMyKu94FHc-Tl17Of7AsET6UaXB_F_ZtUv2eGwcmpdS7IAqxvrIJLDlOgVkSq6dIaij8m_iUjHCUBAIOHZtrfCcXVGhW6ZsN3S_Hp1mEjF_DV7es2XHS0fLd6z9o0SBrMeLMYE8o3D0eVmiPFYOHWIAWk20mgdxFpTbIkvZFeme1tKjIfuvQkkwqQLPTq5qMs6ddiQLIPeFYBsQYXwxitS4IqrH6n5psEcqCrou0"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-slate-950/70" />

                            <div className="relative z-10 max-w-3xl">
                                <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary backdrop-blur">
                                    <span className="material-symbols-outlined text-sm">storefront</span>
                                    Main Store Experience
                                </div>
                                <h1 className="mb-6 text-4xl font-extrabold text-white drop-shadow-lg md:text-6xl">
                                    Welcome to <span className="text-primary">Zeb Food Bank</span>
                                </h1>
                                <p className="mb-8 text-lg font-medium text-white/90 md:text-xl">
                                    Experience the best fast food in the heart of Islampur, Swat. Modern dining meets local hospitality.
                                </p>
                                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                    <a
                                        className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:brightness-110"
                                        href="https://maps.google.com/?q=Main+Road+Islampur+Swat+Pakistan"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <span className="material-symbols-outlined">directions</span>
                                        Get Directions
                                    </a>
                                    <Link
                                        className="rounded-full border border-white/30 bg-white/20 px-8 py-4 text-lg font-bold text-white backdrop-blur-md transition-all hover:bg-white/30"
                                        href={route('order.now')}
                                    >
                                        View Menu
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 items-center gap-12 px-6 py-12 md:px-20 lg:grid-cols-2">
                        <div>
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Where to find us</span>
                            <h2 className="mt-2 mb-6 text-3xl font-extrabold md:text-4xl">Located in the scenic heart of Islampur, Swat</h2>
                            <p className="mb-8 text-lg text-slate-600">
                                We are conveniently situated in Islampur, known for its beautiful landscapes and weaving heritage.
                                Whether you are a local regular or a traveler exploring the valley, our doors are open for a
                                dependable meal and a clean dine-in experience.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-primary/20 p-3 text-primary">
                                        <span className="material-symbols-outlined">location_on</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Address</h4>
                                        <p className="text-slate-500">Main Road, Islampur Village, Swat District, KPK, Pakistan</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-primary/20 p-3 text-primary">
                                        <span className="material-symbols-outlined">schedule</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Opening Hours</h4>
                                        <p className="text-slate-500">Mon - Sun: 10:00 AM - 11:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="h-96 overflow-hidden rounded-[2rem] shadow-2xl">
                            <img
                                alt="Map of Islampur, Swat"
                                className="h-full w-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkaUfM4ZhPhnKp3aHVsWXYFC-6g3d6aIGcCeXT2dBvygDowr3P3Kl3Id4MAXH6wyOVsGkViepg7GfihoMNwetriAC0uEzd5VJqGZ2iBArCkPKB6Z-lCMQoNeudjAQSHVNWTXvlqeVH7hbg7F6AjKwf307fKnTAHJPic0R3QHte8OjP_lXsZxxBzwozkqDeQb8qIMwvFxkak1-d_2v1-6mmJsqNDqjaSwGGqtnMYkJ_Q1OLeoN9Y3ngjUaBZe19Haz4JD3MEu2DmNs"
                            />
                        </div>
                    </section>

                    <section className="bg-primary/5 px-6 py-16 md:px-20">
                        <div className="mb-12 text-center">
                            <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">Our Shop Gallery</h2>
                            <p className="text-slate-600">Step inside and see where the kitchen, service, and atmosphere come together.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            <div className="group aspect-square overflow-hidden rounded-xl">
                                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Interior dining area" src={galleryImages[0]} />
                            </div>
                            <div className="group aspect-square overflow-hidden rounded-xl md:col-span-2 md:row-span-2">
                                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Restaurant interior" src={galleryImages[1]} />
                            </div>
                            <div className="group aspect-square overflow-hidden rounded-xl">
                                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Chef preparing burgers" src={galleryImages[2]} />
                            </div>
                            <div className="group aspect-square overflow-hidden rounded-xl">
                                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Signature burger with fries" src={galleryImages[3]} />
                            </div>
                            <div className="group aspect-square overflow-hidden rounded-xl">
                                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Beverage bar" src={galleryImages[4]} />
                            </div>
                        </div>
                    </section>

                    <section className="px-6 py-20 md:px-20">
                        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <div className="max-w-xl">
                                <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">In-Shop Services</h2>
                                <p className="text-slate-600">
                                    We go beyond just food. The store is designed for comfort, speed, and a consistent customer experience.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 font-bold text-slate-900">
                                <div className="rounded-full bg-primary/20 p-2 text-primary">
                                    <span className="material-symbols-outlined">verified</span>
                                </div>
                                Quality Guaranteed
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {services.map((service) => (
                                <div
                                    key={service.title}
                                    className="group rounded-xl border border-primary/10 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-slate-900">
                                        <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                                    </div>
                                    <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                                    <p className="text-slate-500">{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <Footer auth={auth} />
            </div>
        </>
    );
}
