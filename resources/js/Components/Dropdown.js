import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/inertia-react';

const Dropdown = ({ children }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const close = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener('click', close);
        return () => document.removeEventListener('click', close);
    }, []);

    return (
        <div className="relative" ref={ref}>
            {React.Children.map(children, (child) =>
                React.cloneElement(child, { open, setOpen })
            )}
        </div>
    );
};

const Trigger = ({ children, open, setOpen }) => (
    <div onClick={() => setOpen(!open)}>{children}</div>
);

const Content = ({ children, open }) =>
    open ? (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
            <div className="py-1">{children}</div>
        </div>
    ) : null;

const DropdownLink = ({ href, method = 'get', as = 'a', children }) => (
    <Link href={href} method={method} as={as} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        {children}
    </Link>
);

Dropdown.Trigger = Trigger;
Dropdown.Content = Content;
Dropdown.Link = DropdownLink;

export default Dropdown;
