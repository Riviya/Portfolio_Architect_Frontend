import React, { useEffect, useState } from 'react';
import { profileService } from '../../services/api';
import './ProfileManagement.css';

const ProfileManagement = () => {
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({ name: '', bio: '', sectionHeader: '' });
    const [profileImagePreview, setProfileImagePreview] = useState(null);
    const [backgroundImagePreview, setBackgroundImagePreview] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await profileService.getProfile();
            const data = response.data.data;
            setProfileData(data);
            setFormData({
                name: data.name || '',
                bio: data.bio || '',
                sectionHeader: data.sectionHeader || 'Featured Projects'
            });
        } catch (err) {
            setError('Failed to load profile data');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setSuccess('');
            await profileService.updateProfile(formData);
            setSuccess('Profile updated successfully!');
            await fetchProfile();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
            console.error(err);
        }
    };

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUploadProfileImage = async () => {
        const fileInput = document.getElementById('profileImageInput');
        const file = fileInput?.files[0];
        if (!file) return;

        try {
            setError('');
            setUploading(true);
            await profileService.uploadProfilePicture(file);
            setSuccess('Profile picture uploaded successfully!');
            setProfileImagePreview(null);
            fileInput.value = '';
            await fetchProfile();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to upload profile picture');
        } finally {
            setUploading(false);
        }
    };

    const handleDeleteProfileImage = async () => {
        try {
            setError('');
            await profileService.deleteProfilePicture();
            setSuccess('Profile picture deleted successfully!');
            await fetchProfile();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete profile picture');
        }
    };

    const handleBackgroundImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBackgroundImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUploadBackgroundImage = async () => {
        const fileInput = document.getElementById('backgroundImageInput');
        const file = fileInput?.files[0];
        if (!file) return;

        try {
            setError('');
            setUploading(true);
            await profileService.uploadBackgroundImage(file);
            setSuccess('Background image uploaded successfully!');
            setBackgroundImagePreview(null);
            fileInput.value = '';
            await fetchProfile();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to upload background image');
        } finally {
            setUploading(false);
        }
    };

    const handleDeleteBackgroundImage = async () => {
        try {
            setError('');
            await profileService.deleteBackgroundImage();
            setSuccess('Background image deleted successfully!');
            await fetchProfile();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete background image');
        }
    };

    if (loading) {
        return <div className="management-container"><div className="loading">Loading profile...</div></div>;
    }

    return (
        <div className="management-container">
            <h2 className="management-title">Profile Management</h2>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="management-grid">
                {/* Profile Information */}
                <section className="management-section">
                    <h3 className="section-title">Profile Information</h3>
                    <form onSubmit={handleUpdateProfile} className="form">
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="bio" className="form-label">Bio</label>
                            <textarea
                                id="bio"
                                name="bio"
                                className="form-textarea"
                                value={formData.bio}
                                onChange={handleInputChange}
                                placeholder="Enter your bio"
                                rows="4"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="sectionHeader" className="form-label">Projects Section Header</label>
                            <input
                                type="text"
                                id="sectionHeader"
                                name="sectionHeader"
                                className="form-input"
                                value={formData.sectionHeader}
                                onChange={handleInputChange}
                                placeholder="Enter section header"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">Save Changes</button>
                    </form>
                </section>

                {/* Profile Picture */}
                <section className="management-section">
                    <h3 className="section-title">Profile Picture</h3>
                    {profileData?.profilePictureUrl && (
                        <div className="image-preview">
                            <img src={profileData.profilePictureUrl} alt="Profile" className="preview-image" />
                        </div>
                    )}
                    {profileImagePreview && (
                        <div className="image-preview">
                            <img src={profileImagePreview} alt="Preview" className="preview-image" />
                            <p className="preview-text">Preview</p>
                        </div>
                    )}
                    <div className="form-group">
                        <input
                            type="file"
                            id="profileImageInput"
                            accept="image/*"
                            onChange={handleProfileImageChange}
                            className="form-file"
                        />
                    </div>
                    <div className="button-group">
                        <button
                            onClick={handleUploadProfileImage}
                            disabled={!profileImagePreview || uploading}
                            className="btn btn-primary"
                        >
                            {uploading ? 'Uploading...' : 'Upload Picture'}
                        </button>
                        {profileData?.profilePictureUrl && (
                            <button onClick={handleDeleteProfileImage} className="btn btn-danger">
                                Delete Picture
                            </button>
                        )}
                    </div>
                </section>

                {/* Background Image */}
                <section className="management-section">
                    <h3 className="section-title">Background Image</h3>
                    {profileData?.backgroundImageUrl && (
                        <div className="image-preview">
                            <img src={profileData.backgroundImageUrl} alt="Background" className="preview-image" />
                        </div>
                    )}
                    {backgroundImagePreview && (
                        <div className="image-preview">
                            <img src={backgroundImagePreview} alt="Preview" className="preview-image" />
                            <p className="preview-text">Preview</p>
                        </div>
                    )}
                    <div className="form-group">
                        <input
                            type="file"
                            id="backgroundImageInput"
                            accept="image/*"
                            onChange={handleBackgroundImageChange}
                            className="form-file"
                        />
                    </div>
                    <div className="button-group">
                        <button
                            onClick={handleUploadBackgroundImage}
                            disabled={!backgroundImagePreview || uploading}
                            className="btn btn-primary"
                        >
                            {uploading ? 'Uploading...' : 'Upload Background'}
                        </button>
                        {profileData?.backgroundImageUrl && (
                            <button onClick={handleDeleteBackgroundImage} className="btn btn-danger">
                                Delete Background
                            </button>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ProfileManagement;
