import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Login from './admin/Login/Login';
import Dashboard from './admin/Dashboard/Dashboard';
import './App.css';

const ProtectedRoute = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/admin" replace />;
};

const App = () => {
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem('darkMode') === 'true'
    );

    useEffect(() => {
        localStorage.setItem('darkMode', darkMode);
        document.body.className = darkMode ? 'dark-mode' : 'light-mode';
    }, [darkMode]);

    return (
        <Router>
            <Routes>
                {/* Admin Routes */}
                <Route
                    path="/admin"
                    element={isAuthenticated() ? <Navigate to="/admin/dashboard" replace /> : <Login />}
                />
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Public Routes */}
                <Route
                    path="/*"
                    element={
                        <>
                            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
                            <Hero />
                            <Projects />
                            <Contact />
                            <Footer />
                        </>
                    }
                />
            </Routes>
        </Router>
    );
};

export default App;
