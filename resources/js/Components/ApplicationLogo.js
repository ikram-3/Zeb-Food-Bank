import React from 'react';

export default function ApplicationLogo(props) {
    return (
        <svg {...props} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="48" height="48" rx="12" />
            <path d="M20 36h24v4H20zm0-8h24v4H20z" fill="white" />
        </svg>
    );
}
