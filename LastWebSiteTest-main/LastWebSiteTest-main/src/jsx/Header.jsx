import React, { useState } from 'react';
import '../css/Header.css';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header">
            <nav className="header-left">
                <a href="/" className="title-underline">
                    <h1 className="gradient-text">QR MENÜ</h1>
                    <p className="gradient-text">Powered by YUTA</p>
                </a>
            </nav>

            {/* Hamburger ikonu */}
            <div
                className={`icon-menu ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? '✕' : '☰'}
            </div>

            {/* Menü linkleri */}
            <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
                <ul className="nav-links">
                    <li className='menus-button'><a href="#top">Ana Sayfa</a></li>
                    <li className='menus-button'><a href="#menu">Menüler</a></li>
                    <li className='menus-button'><a href="#qrsection">QR Tasarım</a></li>
                    <li className='menus-button'><a href="#about">Fiyatlar</a></li>
                    <li className='menus-button'><a href="#contact">İletişim</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
