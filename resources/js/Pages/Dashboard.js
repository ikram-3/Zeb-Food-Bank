import React from 'react';
import Authenticated from '@/Layouts/Authenticated';
import { Head } from '@inertiajs/inertia-react';
import { Link } from '@inertiajs/inertia-react';

export default function Dashboard(props) {
    const quickActions = [
        { label: 'Manage Menu', description: 'View categories and active products', href: route('admin.menu-management') },
        { label: 'Add Product', description: 'Create new food items and pricing', href: route('admin.add-product') },
        { label: 'Order Management', description: 'Track incoming and completed orders', href: route('admin.order-management') },
        { label: 'Reports', description: 'Review sales and top-selling items', href: route('admin.reports') },
        { label: 'Open POS', description: 'Take orders from the counter screen', href: route('pos.index') },
    ];

    return (
        <Authenticated
            auth={props.auth}
            errors={props.errors}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Zeb Food Control Panel</h2>}
        >
            <Head title="Control Panel" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {quickActions.map((action) => (
                            <Link
                                key={action.label}
                                href={action.href}
                                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-200 transition"
                            >
                                <h3 className="text-lg font-semibold text-gray-900">{action.label}</h3>
                                <p className="mt-2 text-sm text-gray-600">{action.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}
