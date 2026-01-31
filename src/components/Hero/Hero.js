import React, { useEffect, useState } from 'react';
import { profileService } from '../../services/api';
import './Hero.css';

const Hero = () => {
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await profileService.getProfile();
            setProfileData(response.data.data);
        } catch (err) {
            setError('Failed to load profile');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <section className="hero" id="home"><div className="loading">Loading...</div></section>;
    }

    if (error) {
        return <section className="hero" id="home"><div className="error">{error}</div></section>;
    }

    if (!profileData) {
        return <section className="hero" id="home"><div className="error">No profile data available</div></section>;
    }

    return (
        <section
            className="hero"
            id="home"
            style={{
                backgroundImage: profileData.backgroundImageUrl
                    ? `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('${profileData.backgroundImageUrl}')`
                    : 'linear-gradient(135deg, #F8F8F8 0%, #EAEAEA 100%)'
            }}
        >
            <div className="hero-content">
                {profileData.profilePictureUrl && (
                    <img
                        src={profileData.profilePictureUrl}
                        alt="Profile"
                        className="hero-profile-picture"
                    />
                )}
                <h1 className="hero-name">{profileData.name}</h1>
                <p className="hero-bio">{profileData.bio}</p>
            </div>
        </section>
    );
};

export default Hero;
