import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Emails({ stats, campaigns = [] }) {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        audience: 'newsletter',
        subject: '',
        body: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('admin.emails.store'), {
            preserveScroll: true,
            onSuccess: () => reset('subject', 'body'),
        });
    };

    return (
        <>
            <Head title="Email Campaigns" />
            <AdminLayout
                title="Email Campaigns"
                subtitle="Send advertisement emails to subscribers, users, or admins."
                searchPlaceholder="Search campaigns..."
            >
                <div className="mb-6 grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Registered Users</p>
                        <p className="mt-2 text-3xl font-black">{stats.users}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Newsletter Subscribers</p>
                        <p className="mt-2 text-3xl font-black">{stats.subscribers}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Admin Accounts</p>
                        <p className="mt-2 text-3xl font-black">{stats.admins}</p>
                    </div>
                </div>

                {flash?.success ? (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        {flash.success}
                    </div>
                ) : null}

                {flash?.error ? (
                    <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                        {flash.error}
                    </div>
                ) : null}

                <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                    <form className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={submit}>
                        <h3 className="text-xl font-bold">Send New Campaign</h3>
                        <p className="mt-1 text-sm text-slate-500">Use this screen for promotions, announcements, and admin email outreach.</p>

                        <div className="mt-6 grid gap-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="audience">
                                    Audience
                                </label>
                                <select
                                    id="audience"
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                    value={data.audience}
                                    onChange={(event) => setData('audience', event.target.value)}
                                >
                                    <option value="newsletter">Newsletter Subscribers</option>
                                    <option value="users">Registered Users</option>
                                    <option value="admins">Admins Only</option>
                                    <option value="all">Everyone</option>
                                </select>
                                {errors.audience ? <p className="mt-1 text-xs text-red-500">{errors.audience}</p> : null}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="subject">
                                    Email Subject
                                </label>
                                <input
                                    id="subject"
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                    placeholder="Weekend offer, announcement, delivery update..."
                                    value={data.subject}
                                    onChange={(event) => setData('subject', event.target.value)}
                                />
                                {errors.subject ? <p className="mt-1 text-xs text-red-500">{errors.subject}</p> : null}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="body">
                                    Message Body
                                </label>
                                <textarea
                                    id="body"
                                    className="min-h-[240px] w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary"
                                    placeholder="Write the email content here. Line breaks are preserved."
                                    value={data.body}
                                    onChange={(event) => setData('body', event.target.value)}
                                />
                                {errors.body ? <p className="mt-1 text-xs text-red-500">{errors.body}</p> : null}
                            </div>

                            <button
                                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-bold text-slate-900 transition-colors hover:bg-primary/90 disabled:opacity-60"
                                disabled={processing}
                                type="submit"
                            >
                                {processing ? 'Sending...' : 'Send Campaign'}
                            </button>
                        </div>
                    </form>

                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-xl font-bold">Recent Campaigns</h3>
                        <p className="mt-1 text-sm text-slate-500">Delivery log for recently sent admin and advertisement emails.</p>

                        <div className="mt-6 space-y-4">
                            {campaigns.map((campaign) => (
                                <div key={campaign.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <h4 className="font-bold text-slate-900">{campaign.subject}</h4>
                                        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-900">
                                            {campaign.audience}
                                        </span>
                                    </div>
                                    <div className="mt-3 grid gap-2 text-sm text-slate-500">
                                        <p>Sent by: {campaign.sender}</p>
                                        <p>Recipients: {campaign.sent_count}</p>
                                        <p>Sent at: {campaign.sent_at}</p>
                                    </div>
                                </div>
                            ))}

                            {campaigns.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
                                    No campaigns have been sent yet.
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
