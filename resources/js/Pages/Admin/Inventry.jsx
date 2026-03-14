import React from 'react';
import { Head } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Inventry() {
    return (
        <>
            <Head title="Inventory" />
            <AdminLayout title="Inventory" subtitle="Track stock and low quantity products." searchPlaceholder="Search inventory...">
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                    <p className="text-slate-600">Inventory page is ready for stock data.</p>
                </div>
            </AdminLayout>
        </>
    );
}
