import React from 'react';

const Header = () => {
    return (
        <header style={{ backgroundColor: '#f8e1e1', padding: '20px', textAlign: 'center' }}>
            <h1 style={{ color: '#d18f8f', fontFamily: 'Georgia, serif' }}>A Love Story</h1>
            <nav>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#message" style={{ textDecoration: 'none', color: '#d18f8f' }}>Message</a>
                    </li>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#gallery" style={{ textDecoration: 'none', color: '#d18f8f' }}>Gallery</a>
                    </li>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#timeline" style={{ textDecoration: 'none', color: '#d18f8f' }}>Timeline</a>
                    </li>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#quotes" style={{ textDecoration: 'none', color: '#d18f8f' }}>Quotes</a>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;