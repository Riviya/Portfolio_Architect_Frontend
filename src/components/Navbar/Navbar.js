import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import DarkModeToggle from '../DarkModeToggle/DarkModeToggle';
import './Navbar.css';

const Navbar = ({ darkMode, setDarkMode }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-logo">
                    <a href="#home">Portfolio</a>
                </div>

                <button
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>

                <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
                    <li>
                        <button onClick={() => scrollToSection('home')} className="nav-link">
                            Home
                        </button>
                    </li>
                    <li>
                        <button onClick={() => scrollToSection('projects')} className="nav-link">
                            Projects
                        </button>
                    </li>
                    <li>
                        <button onClick={() => scrollToSection('contact')} className="nav-link">
                            Contact
                        </button>
                    </li>
                    <li>
                        <a href="/admin" className="nav-link">
                            Admin
                        </a>
                    </li>
                </ul>

                <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>
        </nav>
    );
};

export default Navbar;
