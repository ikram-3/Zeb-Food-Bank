import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

const storyImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCSkyAVfBo5b01z7IEf-QBYhmhIC4rgKBgJZRETO43Hkfje77BpNjyXOKXoCIN7tOaLCT6ji2sCUFJpMHf1jha4eqBNP4Mo-PpSje2aX03yuMjDEtbjqybnREHBqxm7fbQ1OlrgYo0fOXZBTSvJgzVzsJc_xBodvf1UlXwbuN0eGO-XBvUVMHKUm5uPuGTzBfan57E4FwMa5u_4VbgMhQRVtX3deZNlHkjROegHc5sDDxA_vAwfN-U13tE1a384Hb6JlRT6falCD88',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAoPqtreLNwS5f544_h9aHE6iaK8zhrUgz-NVXlnGKzp8f3mQmaeHi-I3Ul2w8pFLZFhl5IDf9nAvpunii5-CdstGq0955NvLOn1rE59Ke9x6wv6rAXaLK4fPqtgNf-NBrUblMzDBPUQ4n61EwbF4iiucN9bzpFtdj09PblJ2HJ1J_IErP4mIvHuO_vhoNZWgMbId0dRdBHmM9NhcLbXR_G_O_8YSJzGGUvkl8GJlhLxOP6gJRHZbnqzYBetELqc8j1LUOxoegKH5c',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAd7a2n_l3qh6bunhNBqjH_a1izP9Iy2m3c8WYtEdKRTEqP9JAxv86nuahgVEj8W0DnJbDnuuH-VoRv00eeUeMz5p0tm_7bAQ6W8D0HMWD7g2k3MB5Cs0PnRm8agFwMsE9rsk7Nkut0wpNZtyq11GhNa2tN9D8HQU6HA0_JLoo6h0R53aRz_uLxVMC_-FU53aMuIuZwzDgWJ2F8etv1GDNad8ouzr-qI9-FfbiDyBXKTlqlVQeVKGl8-emgYLtJaVeQZ91_x38qPZ4',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBzMnd7dl53n9F-GL5yJ5l7ZN8A93sXUEhMuizjdFqc0yfULxlZ3khj5MMovdq1Z6FZxd4JZ9xrs8hdskNx5ThLZZqMx3Q41Dq6aJcTIotoAhpEaEfknhjU2z_rLHOhAtnNDftvUCgcPaHrcn-tXNK6lLGypzrjF4RldzYCilZo6eAZpyi-90MJWNcNyS7Mbr9lRlKI8Jq4OamxxOzeSz8S2-4L2QRDPVFDFjwhT41jMrPnZsK2WNEhb9pozua6hU4VQyl3MmzdJWI',
];

const values = [
    {
        icon: 'volunteer_activism',
        title: 'Dignity First',
        description:
            'Every customer and community member is treated with the utmost respect and care, regardless of their circumstances.',
    },
    {
        icon: 'high_quality',
        title: 'Unyielding Quality',
        description:
            'We never compromise on ingredients. From fresh poultry to organic vegetables, quality is our promise.',
    },
    {
        icon: 'groups',
        title: 'Community Impact',
        description:
            'A portion of our proceeds directly supports local initiatives and food relief programs in the Swat valley.',
    },
];

const impactItems = [
    { icon: 'school', title: 'Student Support', description: 'Subsidized meals for local students in Mingora.' },
    { icon: 'emergency', title: 'Emergency Relief', description: 'Quick response food aid during local emergencies.' },
    { icon: 'eco', title: 'Local Sourcing', description: 'Supporting local farmers in the Swat region.' },
    { icon: 'handshake', title: 'Job Creation', description: 'Providing stable employment for local youth.' },
];

export default function AboutUs(props) {
    return (
        <>
            <Head title="About Us - Zeb Food Bank" />
            <div className="bg-background-light font-display text-slate-900">
                <Header active="About Us" auth={props.auth} />

                <main>
                    <section className="relative overflow-hidden px-4 py-20">
                        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
                            <div className="z-10">
                                <span className="mb-6 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-bold text-slate-900">
                                    Established in Islampur, Swat
                                </span>
                                <h2 className="mb-6 text-5xl font-black leading-tight lg:text-7xl">
                                    Serving Swat with <span className="text-primary">Dignity and Care</span>
                                </h2>
                                <p className="mb-8 max-w-xl text-lg text-slate-600">
                                    We believe that high-quality food is a right, not a privilege. Located in the heart of
                                    Islampur, we are dedicated to nourishing our community one meal at a time.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <div className="flex items-center gap-2 rounded-xl border border-primary/10 bg-white p-3 shadow-sm">
                                        <span className="material-symbols-outlined text-primary">local_shipping</span>
                                        <span className="text-sm font-bold">Free Delivery: Mingora, Islampur, Marghazar</span>
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
                                <div className="overflow-hidden rounded-xl shadow-2xl rotate-2">
                                    <img
                                        alt="Delicious Zinger Burger"
                                        className="aspect-video w-full object-cover lg:aspect-square"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGjyN1Tigp0amMkIpk2tzWf8adMnIRZ2mCb6JDntFJmIjFjie48vgI2qO4xyUdIEVim9HXZ4LsRAD3B-8cvTQPnD3sTYS7OEC4137hhrj5EXsqRPrO99sVDkJ98ytDYvqGxIVsCNzkFUrWrUDEJnD6LjDLnbrCPXuu1-NaJHfwEDMhsTsK2f49guaoAjEGKO1Qpg0zSKNrJ3O2gsaZrONx11LE9F5_cZjQGvHvtghPBIfv4-9fZzX0DJ4xKTJTDt8R7_djDhMQ7qk"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white py-24">
                        <div className="mx-auto max-w-7xl px-4">
                            <div className="flex flex-col items-center gap-16 lg:flex-row">
                                <div className="grid w-full grid-cols-2 gap-4 lg:w-1/2">
                                    <div className="space-y-4">
                                        <img alt="Chicken Wings" className="h-48 w-full rounded-lg object-cover" src={storyImages[0]} />
                                        <img alt="Fast Food Combo" className="h-64 w-full rounded-lg object-cover" src={storyImages[1]} />
                                    </div>
                                    <div className="space-y-4 pt-8">
                                        <img alt="Chef Cooking" className="h-64 w-full rounded-lg object-cover" src={storyImages[2]} />
                                        <img alt="Chicken Burger" className="h-48 w-full rounded-lg object-cover" src={storyImages[3]} />
                                    </div>
                                </div>

                                <div className="w-full lg:w-1/2">
                                    <h3 className="mb-6 text-3xl font-bold">Our Story</h3>
                                    <p className="mb-6 text-lg leading-relaxed text-slate-600">
                                        Zeb Food Bank started with a simple yet powerful idea: to combine the love for authentic
                                        fast food with a deep commitment to social welfare. Nestled in the scenic beauty of
                                        Islampur, Swat, we saw an opportunity to serve our people more than just meals.
                                    </p>
                                    <p className="mb-8 text-lg leading-relaxed text-slate-600">
                                        Since our inception, we have become a staple for food lovers in Mingora and Marghazar,
                                        known for our signature zingers, wings, and premium burgers. But at our core, we remain
                                        a community-focused kitchen.
                                    </p>
                                    <div className="grid grid-cols-2 gap-8">
                                        <div>
                                            <h4 className="mb-2 text-4xl font-black text-primary">5K+</h4>
                                            <p className="text-sm font-semibold uppercase tracking-wider">Meals Served</p>
                                        </div>
                                        <div>
                                            <h4 className="mb-2 text-4xl font-black text-primary">100%</h4>
                                            <p className="text-sm font-semibold uppercase tracking-wider">Halal Ingredients</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-background-light py-24">
                        <div className="mx-auto max-w-7xl px-4">
                            <div className="mb-16 text-center">
                                <h3 className="mb-4 text-3xl font-bold">Mission &amp; Values</h3>
                                <p className="mx-auto max-w-2xl text-slate-600">
                                    The pillars that define every meal we prepare and every delivery we make.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                {values.map((value) => (
                                    <div key={value.title} className="rounded-xl border border-primary/10 bg-white p-10 transition-transform hover:-translate-y-2">
                                        <span className="material-symbols-outlined mb-6 text-5xl text-primary">{value.icon}</span>
                                        <h4 className="mb-4 text-xl font-bold">{value.title}</h4>
                                        <p className="text-slate-600">{value.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="relative py-24">
                        <div className="mx-auto max-w-7xl px-4">
                            <div className="flex flex-col overflow-hidden rounded-xl bg-primary lg:flex-row">
                                <div className="p-12 text-background-dark lg:w-1/2 lg:p-20">
                                    <h3 className="mb-8 text-4xl font-extrabold">Why Choose Zeb Food Bank?</h3>
                                    <ul className="space-y-6">
                                        <li className="flex items-start gap-4">
                                            <span className="material-symbols-outlined font-bold">check_circle</span>
                                            <div>
                                                <p className="text-xl font-bold">Fast &amp; Fresh</p>
                                                <p className="opacity-80">Cooked to order and delivered piping hot to your doorstep.</p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-4">
                                            <span className="material-symbols-outlined font-bold">check_circle</span>
                                            <div>
                                                <p className="text-xl font-bold">Local Free Delivery</p>
                                                <p className="opacity-80">Serving Mingora, Islampur, and Marghazar with zero delivery fees.</p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-4">
                                            <span className="material-symbols-outlined font-bold">check_circle</span>
                                            <div>
                                                <p className="text-xl font-bold">Social Responsibility</p>
                                                <p className="opacity-80">Your hunger satisfies the hunger of the less fortunate.</p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div className="relative min-h-[400px] lg:w-1/2">
                                    <img
                                        alt="Our Signature Burger"
                                        className="absolute inset-0 h-full w-full object-cover"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeEjR1uI4x9TTlWMMes6_APGBMLIoelipp-oRjf20-V7ZlY4qJ-1tBBTpAbkYq1D5yGHLQzrbEkitkl-DJHtFgRMcvZbcUGkP-AJqjbXzJuSdsrYPs7ghLB4tajDNxvWSVontWsUL0EX9_-ZD0hVCumwV4efrkCQBlZV6Znh1zr6jIiQV_vG9Z3jmIiGly326v42Yhm4uNF8p0UBLUfUHMExcpP8yoaP45pP5W5ItLIqD5xXw2uA2dTvMV-JNeEEkAmAdWrAzmqag"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white py-24">
                        <div className="mx-auto max-w-7xl px-4 text-center">
                            <h3 className="mb-6 text-3xl font-bold">Our Community Impact</h3>
                            <p className="mx-auto mb-12 max-w-3xl text-slate-600">
                                Being located in Islampur, Swat, we understand the importance of brotherhood and community. Our impact
                                goes beyond the kitchen.
                            </p>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                                {impactItems.map((item) => (
                                    <div key={item.title} className="rounded-lg bg-background-light p-6">
                                        <span className="material-symbols-outlined mb-4 text-4xl text-primary">{item.icon}</span>
                                        <h5 className="mb-2 font-bold">{item.title}</h5>
                                        <p className="text-sm text-slate-500">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="py-24">
                        <div className="mx-auto max-w-7xl px-4">
                            <div className="flex flex-col items-center gap-12 overflow-hidden rounded-xl bg-slate-900 lg:flex-row">
                                <div className="h-[450px] w-full lg:w-1/2">
                                    <img
                                        alt="Islampur Swat Landscape"
                                        className="h-full w-full object-cover opacity-80"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFnU02C7z7PLsZZ8HSAFZgZj7ytgh20pJJN-kvUcsRh1hhXWD7P0MZV8zkbOGH3o7Hn6KlVrJg5-7u6afro9fxoyo24E2a9CDAh47-Lenrcc9f4rBw4pPwNu4sSpq81uq9hC3qgolaMITP9XW7lqpKgI5r5XFCwRWHPqQF3P7ODvKTP-9n2-b4qCCYPsyAV_IgnTbfgu-iWpTjIwqnTpW-I-9cJLRzTAvYlX-hEFZL_CYO6N0gBE3tZ6PF4Uq2efjnxTWXaWvcq6w"
                                    />
                                </div>
                                <div className="w-full p-12 text-white lg:w-1/2">
                                    <h3 className="mb-6 text-3xl font-bold">Find Us in Islampur</h3>
                                    <p className="mb-8 text-slate-300">
                                        Come visit us and experience the hospitality of Swat paired with the best fast food in the
                                        valley.
                                    </p>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <span className="material-symbols-outlined text-primary">location_on</span>
                                            <span>Main Bazaar, Islampur, Swat, KPK</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="material-symbols-outlined text-primary">call</span>
                                            <span>+92 3XX XXXXXXX</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="material-symbols-outlined text-primary">schedule</span>
                                            <span>11:00 AM - 11:00 PM Daily</span>
                                        </div>
                                    </div>
                                    <Link
                                        href={route('order.now')}
                                        className="mt-10 inline-flex rounded-full bg-primary px-8 py-3 font-bold text-background-dark transition-transform hover:scale-105"
                                    >
                                        Get Directions
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer auth={props.auth} />
            </div>
        </>
    );
}
