import React, { useState } from 'react';
import NavLink from './NavLink';
import { Logs, X } from 'lucide-react';

const navLinks = [
    {
        id: 1,
        name: 'Home',
        path: '/',
    },
    {
        id: 2,
        name: 'About',
        path: '/about',
    },
    {
        id: 3,
        name: 'Services',
        path: '/services',
    },
    {
        id: 4,
        name: 'Blog',
        path: '/blog',
    },
    {
        id: 5,
        name: 'Contact',
        path: '/contact',
    },
];

const Navbar = () => {
    const [show, setShow] = useState(false);
    const links = navLinks.map((link) => (
        <NavLink key={link.id} link={link}></NavLink>
    ));

    return (
        <nav className="flex justify-between mx-7 my-5">
            <span className="flex gap-7" onClick={() => setShow(!show)}>
                {show ? (
                    <X className="md:hidden"></X>
                ) : (
                    <Logs className="md:hidden"></Logs>
                )}
                <ul
                    className={`absolute bg-green-400 px-3 py-1 duration-1000 ${
                        show ? 'top-10' : '-top-40'
                    }`}>
                    {links}
                </ul>

                <h1>My Navbar</h1>
            </span>
            <ul className="md:flex hidden gap-5">{links}</ul>

            {/* <ul className="flex">
                {navLinks.map((link) => (
                    <li className="mr-5"> 
                        <a href={link.path}>{link.name}</a>
                    </li>
                ))}
            </ul> */}

            {/* <ul className="flex">
                <li className="mr-5">
                    <a href="/">Home</a>
                </li>
                <li className="mr-5">
                    <a href="/about">About</a>
                </li>
                <li className="mr-5">
                    <a href="/blog">Blog</a>
                </li>
            </ul> */}
            <button>Sign in</button>
        </nav>
    );
};

export default Navbar;
