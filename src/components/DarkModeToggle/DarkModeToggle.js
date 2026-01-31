import React from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import './DarkModeToggle.css';

const DarkModeToggle = ({ darkMode, setDarkMode }) => {
    const handleToggle = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        localStorage.setItem('darkMode', newMode);
        document.body.className = newMode ? 'dark-mode' : 'light-mode';
    };

    return (
        <button className="dark-mode-toggle" onClick={handleToggle} aria-label="Toggle dark mode">
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
        </button>
    );
};

export default DarkModeToggle;
