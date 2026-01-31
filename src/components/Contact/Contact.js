import React, { useEffect, useState } from 'react';
import {
    FaInstagram,
    FaFacebook,
    FaLinkedin,
    FaTwitter,
    FaEnvelope
} from 'react-icons/fa';
import { contactService } from '../../services/api';
import './Contact.css';

const Contact = () => {
    const [contactData, setContactData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchContact();
    }, []);

    const fetchContact = async () => {
        try {
            setLoading(true);
            const response = await contactService.getContact();
            setContactData(response.data.data);
        } catch (err) {
            setError('Failed to load contact information');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <section className="contact" id="contact"><div className="contact-loading">Loading...</div></section>;
    }

    if (error) {
        return <section className="contact" id="contact"><div className="contact-error">{error}</div></section>;
    }

    if (!contactData) {
        return <section className="contact" id="contact"><div className="contact-error">No contact information available</div></section>;
    }

    return (
        <section className="contact" id="contact">
            <div className="contact-container">
                <div className="contact-header">
                    <h2 className="contact-title">Get In Touch</h2>
                    <div className="contact-divider"></div>
                </div>

                <div className="contact-content">
                    <p className="contact-description">
                        I'm always interested in hearing about new projects and opportunities.
                    </p>

                    <div className="contact-icons">
                        {contactData.email && (
                            <a
                                href={`mailto:${contactData.email}`}
                                className="contact-icon"
                                title="Email"
                            >
                                <FaEnvelope size={32} />
                            </a>
                        )}
                        {contactData.instagram && (
                            <a
                                href={contactData.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-icon"
                                title="Instagram"
                            >
                                <FaInstagram size={32} />
                            </a>
                        )}
                        {contactData.facebook && (
                            <a
                                href={contactData.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-icon"
                                title="Facebook"
                            >
                                <FaFacebook size={32} />
                            </a>
                        )}
                        {contactData.linkedin && (
                            <a
                                href={contactData.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-icon"
                                title="LinkedIn"
                            >
                                <FaLinkedin size={32} />
                            </a>
                        )}
                        {contactData.twitter && (
                            <a
                                href={contactData.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-icon"
                                title="Twitter"
                            >
                                <FaTwitter size={32} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
