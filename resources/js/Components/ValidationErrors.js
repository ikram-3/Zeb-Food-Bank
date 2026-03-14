import React from 'react';

export default function ValidationErrors({ errors = [] }) {
    return errors.length > 0 ? (
        <div>
            <div className="font-medium text-red-600">Whoops! Something went wrong.</div>
            <ul className="mt-3 list-disc list-inside text-sm text-red-600">
                {errors.map((error) => (
                    <li key={error}>{error}</li>
                ))}
            </ul>
        </div>
    ) : null;
}
