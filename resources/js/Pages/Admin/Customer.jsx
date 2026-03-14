import React from 'react';
import { Head } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Customer() {
    return (
        <>
            <Head title="Customers" />
            <AdminLayout title="Customers" subtitle="View and manage customer records." searchPlaceholder="Search customers...">
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                    <p className="text-slate-600">Customers page is ready for API connection.</p>
                </div>
            </AdminLayout>
        </>
    );
}
