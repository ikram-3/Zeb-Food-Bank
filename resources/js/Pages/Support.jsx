import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import Header from '@/Components/Home/Header';
import Footer from '@/Components/Home/Footer';

const faqs = [
    {
        question: 'Where do we deliver?',
        answer:
            'We currently provide fast delivery to Mingora, Islampur, and Marghazar. We are expanding to more areas in Swat as demand grows.',
    },
    {
        question: 'How do I order burgers, zingers, and wings?',
        answer:
            'Browse the Product page for regular ordering or the Menu page for bulk quantity requests. Add items to your cart and complete checkout, or contact us directly for large event orders.',
    },
    {
        question: 'What payment methods do you accept?',
        answer:
            'We support Cash on Delivery, online card payments, JazzCash, and EasyPaisa. The available options are shown again during checkout.',
    },
    {
        question: 'How can I track my order?',
        answer:
            'After an order is confirmed, status updates are sent by email. Logged-in customers can also review their current and past orders from the dashboard.',
    },
];

const supportChannels = [
    {
        icon: 'forum',
        title: 'Live Chat',
        subtitle: 'Average response: 2 mins',
        href: route('contact.us'),
    },
    {
        icon: 'call',
        title: 'Phone Support',
        subtitle: '+92 300 1234567',
        href: 'tel:+923001234567',
    },
    {
        icon: 'mail',
        title: 'Email Us',
        subtitle: 'support@zebfoodbank.com',
        href: 'mailto:support@zebfoodbank.com',
    },
];

export default function Support({ auth }) {
    return (
        <>
            <Head title="Help and Support - Zeb Food Bank" />

            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light font-display text-slate-900">
                <Header active="Support" auth={auth} />

                <main className="flex flex-1 flex-col">
                    <section className="relative w-full">
                        <div
                            className="flex min-h-[400px] flex-col items-center justify-center gap-6 bg-cover bg-center bg-no-repeat px-6 py-16 text-center"
                            style={{
                                backgroundImage:
                                    'linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.62)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBK9-WJIFJbtc0MxbeDSbeshPmO69uIg6eTkWZ9msNfbdNqAoMfOohycWNcVHDNyj7ZFPqaWVKrlghN8yeLdQkxUm75N5LACRNwhkt3W0gUTEo06sJzRYCvfKedIgz2UqLJLIATtV8FVBdhiHd5CvCzKT27YXnWiFumJ3MOg53KtnPAO9LJsZwindkYDy6dfcrPEi68L5KgGyTE8b3uVgVT5yDgrCWPovH83_4f7_oa072FkPp7EtvjrekXBFSaLIivfTD0oQ54Eac")',
                            }}
                        >
                            <div className="max-w-3xl">
                                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-white md:text-6xl">
                                    How can we help you today?
                                </h1>
                                <p className="mt-3 text-base font-normal text-white/90 md:text-xl">
                                    Find answers about our menu, delivery areas in Mingora, Islampur, and Marghazar, or get in touch
                                    with our team.
                                </p>
                            </div>

                            <label className="mt-4 flex h-16 w-full max-w-[600px] flex-col">
                                <div className="flex h-full w-full items-stretch overflow-hidden rounded-xl shadow-2xl">
                                    <div className="flex items-center justify-center border-y border-l border-white bg-white pl-5 text-slate-400">
                                        <span className="material-symbols-outlined">search</span>
                                    </div>
                                    <input
                                        className="h-full w-full flex-1 border-y border-white bg-white px-4 text-lg font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                                        placeholder="Search for help articles..."
                                        type="text"
                                    />
                                    <div className="flex items-center justify-center border-y border-r border-white bg-white pr-2">
                                        <button
                                            className="flex h-12 min-w-[100px] items-center justify-center rounded-full bg-primary px-6 text-base font-bold text-slate-900 transition-transform hover:scale-105"
                                            type="button"
                                        >
                                            Search
                                        </button>
                                    </div>
                                </div>
                            </label>
                        </div>
                    </section>

                    <div className="mx-auto w-full max-w-[1200px] px-4 py-12 md:px-10">
                        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                            <div className="flex flex-col gap-8 lg:col-span-2">
                                <div>
                                    <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight text-slate-900">
                                        Popular FAQs
                                    </h2>
                                    <p className="text-slate-600">Everything you need to know about our services.</p>
                                </div>

                                <div className="flex flex-col gap-4">
                                    {faqs.map((faq, index) => (
                                        <details
                                            key={faq.question}
                                            className="group rounded-2xl border border-slate-200 bg-white transition-all"
                                            open={index === 0}
                                        >
                                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6">
                                                <p className="text-lg font-semibold text-slate-900">{faq.question}</p>
                                                <span className="material-symbols-outlined text-slate-500 transition-transform group-open:rotate-180">
                                                    expand_more
                                                </span>
                                            </summary>
                                            <div className="px-6 pb-6 leading-relaxed text-slate-600">{faq.answer}</div>
                                        </details>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="rounded-3xl bg-primary p-8 text-slate-900">
                                    <h3 className="mb-4 text-2xl font-bold">Still need help?</h3>
                                    <p className="mb-6 font-medium text-slate-800">
                                        Our support team is available 24/7 to assist you with any inquiries or issues.
                                    </p>
                                    <div className="flex flex-col gap-4">
                                        {supportChannels.map((channel) => (
                                            <a
                                                key={channel.title}
                                                className="flex items-center gap-4 rounded-2xl bg-white/90 p-4 shadow-sm transition-all hover:bg-white"
                                                href={channel.href}
                                            >
                                                <div className="flex size-10 items-center justify-center rounded-full bg-primary">
                                                    <span className="material-symbols-outlined">{channel.icon}</span>
                                                </div>
                                                <div>
                                                    <p className="font-bold">{channel.title}</p>
                                                    <p className="text-sm opacity-70">{channel.subtitle}</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-slate-300 px-8 py-10 text-center">
                                    <span className="material-symbols-outlined mb-4 text-4xl text-primary">contact_support</span>
                                    <h4 className="mb-2 text-lg font-bold">Visit Contact Page</h4>
                                    <p className="mb-4 text-sm text-slate-600">
                                        Need direct assistance? Use the contact page for detailed support requests.
                                    </p>
                                    <Link className="font-bold text-primary hover:underline" href={route('contact.us')}>
                                        Go to Contact Us page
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
