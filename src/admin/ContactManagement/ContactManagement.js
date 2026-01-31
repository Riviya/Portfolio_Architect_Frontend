import React, { useEffect, useState } from 'react';
import { contactService } from '../../services/api';
import './ContactManagement.css';

const ContactManagement = () => {
    const [contactData, setContactData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        instagram: '',
        facebook: '',
        linkedin: '',
        twitter: ''
    });

    useEffect(() => {
        fetchContact();
    }, []);

    const fetchContact = async () => {
        try {
            setLoading(true);
            const response = await contactService.getContact();
            const data = response.data.data;
            setContactData(data);
            setFormData({
                email: data.email || '',
                instagram: data.instagram || '',
                facebook: data.facebook || '',
                linkedin: data.linkedin || '',
                twitter: data.twitter || ''
            });
        } catch (err) {
            setError('Failed to load contact information');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validateUrls = () => {
        const urlPattern = /^(https?:\/\/)?.+\..+/;
        const socialFields = ['instagram', 'facebook', 'linkedin', 'twitter'];

        for (const field of socialFields) {
            if (formData[field] && !urlPattern.test(formData[field])) {
                setError(`Invalid URL format for ${field}`);
                return false;
            }
        }

        if (formData.email && !formData.email.includes('@')) {
            setError('Invalid email format');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateUrls()) {
            return;
        }

        try {
            setError('');
            await contactService.updateContact(formData);
            setSuccess('Contact information updated successfully!');
            await fetchContact();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update contact information');
            console.error(err);
        }
    };

    if (loading) {
        return <div className="management-container"><div className="loading">Loading contact information...</div></div>;
    }

    return (
        <div className="management-container">
            <h2 className="management-title">Contact Information</h2>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="contact-management-section">
                <div className="management-section">
                    <h3 className="section-title">Update Contact Details</h3>

                    <form onSubmit={handleSubmit} className="form">
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-input"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="your.email@example.com"
                            />
                            <small className="form-helper">Your email address for contact</small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="instagram" className="form-label">Instagram URL</label>
                            <input
                                type="text"
                                id="instagram"
                                name="instagram"
                                className="form-input"
                                value={formData.instagram}
                                onChange={handleInputChange}
                                placeholder="https://instagram.com/username"
                            />
                            <small className="form-helper">Full Instagram profile URL</small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="facebook" className="form-label">Facebook URL</label>
                            <input
                                type="text"
                                id="facebook"
                                name="facebook"
                                className="form-input"
                                value={formData.facebook}
                                onChange={handleInputChange}
                                placeholder="https://facebook.com/username"
                            />
                            <small className="form-helper">Full Facebook profile URL</small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="linkedin" className="form-label">LinkedIn URL</label>
                            <input
                                type="text"
                                id="linkedin"
                                name="linkedin"
                                className="form-input"
                                value={formData.linkedin}
                                onChange={handleInputChange}
                                placeholder="https://linkedin.com/in/username"
                            />
                            <small className="form-helper">Full LinkedIn profile URL</small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="twitter" className="form-label">Twitter URL</label>
                            <input
                                type="text"
                                id="twitter"
                                name="twitter"
                                className="form-input"
                                value={formData.twitter}
                                onChange={handleInputChange}
                                placeholder="https://twitter.com/username"
                            />
                            <small className="form-helper">Full Twitter profile URL</small>
                        </div>

                        <button type="submit" className="btn btn-primary">Save Contact Information</button>
                    </form>
                </div>

                <div className="management-section contact-preview-section">
                    <h3 className="section-title">Preview</h3>
                    <div className="contact-preview">
                        {formData.email && (
                            <p className="preview-item">
                                <strong>Email:</strong> {formData.email}
                            </p>
                        )}
                        {formData.instagram && (
                            <p className="preview-item">
                                <strong>Instagram:</strong> {formData.instagram}
                            </p>
                        )}
                        {formData.facebook && (
                            <p className="preview-item">
                                <strong>Facebook:</strong> {formData.facebook}
                            </p>
                        )}
                        {formData.linkedin && (
                            <p className="preview-item">
                                <strong>LinkedIn:</strong> {formData.linkedin}
                            </p>
                        )}
                        {formData.twitter && (
                            <p className="preview-item">
                                <strong>Twitter:</strong> {formData.twitter}
                            </p>
                        )}
                        {!formData.email &&
                            !formData.instagram &&
                            !formData.facebook &&
                            !formData.linkedin &&
                            !formData.twitter && (
                                <p className="empty-message">No contact information added yet.</p>
                            )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactManagement;
