import React from 'react';

export default function Checkbox({ name, value, className = '', ...props }) {
    return (
        <input
            type="checkbox"
            name={name}
            value={value}
            {...props}
            className={'rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500 ' + className}
        />
    );
}
