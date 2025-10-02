import React from 'react';

const NavLink = ({ link }) => {
    return (
        <li>
            <a href={link.path}>{link.name}</a>
        </li>
    );
};

export default NavLink;
