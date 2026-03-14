import React from 'react';

export default function Label({ value, className = '', children, ...props }) {
    return (
        <label {...props} className={'block font-medium text-sm text-gray-700 ' + className}>
            {value || children}
        </label>
    );
}
