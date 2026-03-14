import React from 'react';
import { Link } from '@inertiajs/inertia-react';

export default function ResponsiveNavLink({ active = false, className = '', children, ...props }) {
    return (
        <Link
            {...props}
            className={
                'block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition duration-150 ease-in-out ' +
                (active
                    ? 'border-indigo-400 text-indigo-700 bg-indigo-50'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300') +
                ' ' +
                className
            }
        >
            {children}
        </Link>
    );
}
