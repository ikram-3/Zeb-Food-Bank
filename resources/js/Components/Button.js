import React from 'react';

export default function Button({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            className={
                'inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 active:bg-gray-900 focus:outline-none transition ' +
                className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
