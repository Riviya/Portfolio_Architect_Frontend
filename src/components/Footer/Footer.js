import React, { useEffect, useState } from 'react';
import { profileService } from '../../services/api';
import './Footer.css';

const Footer = () => {
    const [name, setName] = useState('Portfolio');

    useEffect(() => {
        fetchName();
    }, []);

    const fetchName = async () => {
        try {
            const response = await profileService.getProfile();
            if (response.data.data.name) {
                setName(response.data.data.name);
            }
        } catch (err) {
            console.error('Failed to fetch name', err);
        }
    };

    return (
        <footer className="footer">
            <p className="footer-text">
                © 2024 {name}. All rights reserved.
            </p>
            <p className="footer-credits">
                Built with React
            </p>
        </footer>
    );
};

export default Footer;
