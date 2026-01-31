import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaUser, FaImages, FaPhone } from 'react-icons/fa';
import { logout } from '../../utils/auth';
import ProfileManagement from '../ProfileManagement/ProfileManagement';
import ProjectsManagement from '../ProjectsManagement/ProjectsManagement';
import ContactManagement from '../ContactManagement/ContactManagement';
import './Dashboard.css';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
    };

    return (
        <div className="dashboard">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h1 className="sidebar-title">Admin Panel</h1>
                </div>

                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        <FaUser className="nav-icon" />
                        Profile
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`}
                        onClick={() => setActiveTab('projects')}
                    >
                        <FaImages className="nav-icon" />
                        Projects
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`}
                        onClick={() => setActiveTab('contact')}
                    >
                        <FaPhone className="nav-icon" />
                        Contact
                    </button>
                </nav>

                <button className="logout-button" onClick={handleLogout}>
                    <FaSignOutAlt className="nav-icon" />
                    Logout
                </button>
            </aside>

            <main className="dashboard-content">
                {activeTab === 'profile' && <ProfileManagement />}
                {activeTab === 'projects' && <ProjectsManagement />}
                {activeTab === 'contact' && <ContactManagement />}
            </main>
        </div>
    );
};

export default Dashboard;
