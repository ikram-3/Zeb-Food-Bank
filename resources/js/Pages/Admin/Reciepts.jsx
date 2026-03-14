import React from 'react';
import { Head } from '@inertiajs/inertia-react';
import AdminLayout from '@/Layouts/AdminLayout';

const receipts = [
    { id: 'RCP-3001', order: '#ORD-2211', amount: '$24.50', issuedAt: '2026-03-05 12:42 PM' },
    { id: 'RCP-3000', order: '#ORD-2210', amount: '$17.00', issuedAt: '2026-03-05 12:17 PM' },
];

export default function Reciepts() {
    return (
        <>
            <Head title="Receipts" />
            <AdminLayout title="Receipts" subtitle="Review and print payment receipts." searchPlaceholder="Search receipts...">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100">
                                <th className="px-6 py-4 font-semibold">Receipt ID</th>
                                <th className="px-6 py-4 font-semibold">Order</th>
                                <th className="px-6 py-4 font-semibold">Amount</th>
                                <th className="px-6 py-4 font-semibold">Issued At</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {receipts.map((receipt) => (
                                <tr key={receipt.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-semibold">{receipt.id}</td>
                                    <td className="px-6 py-4 text-slate-700">{receipt.order}</td>
                                    <td className="px-6 py-4 font-bold">{receipt.amount}</td>
                                    <td className="px-6 py-4 text-slate-600">{receipt.issuedAt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </AdminLayout>
        </>
    );
}
