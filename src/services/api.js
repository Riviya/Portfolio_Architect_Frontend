import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // Don't set Content-Type for FormData - browser will set it with boundary
    if (!(config.data instanceof FormData)) {
        config.headers['Content-Type'] = 'application/json';
    }
    return config;
});

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('authToken');
            window.location.href = '/admin';
        }
        return Promise.reject(error);
    }
);

// ==================== AUTH ====================
export const authService = {
    login: (username, password) =>
        api.post('/auth/login', { username, password })
};

// ==================== PROFILE ====================
export const profileService = {
    getProfile: () => api.get('/profile'),
    updateProfile: (data) => api.put('/profile', data),
    uploadProfilePicture: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.put('/profile/profile-picture', formData);
    },
    deleteProfilePicture: () => api.delete('/profile/profile-picture'),
    uploadBackgroundImage: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.put('/profile/background-image', formData);
    },
    deleteBackgroundImage: () => api.delete('/profile/background-image')
};

// ==================== PROJECTS ====================
export const projectService = {
    getAllProjects: () => api.get('/projects'),
    getProjectById: (id) => api.get(`/projects/${id}`),
    createProject: (title, description, coverImage) => {
        const formData = new FormData();
        // Send project data as JSON blob so Spring can parse it
        const projectJson = JSON.stringify({ title, description });
        const projectBlob = new Blob([projectJson], { type: 'application/json' });
        formData.append('project', projectBlob);
        if (coverImage) {
            formData.append('coverImage', coverImage);
        }
        // Don't set Content-Type header manually - let axios/browser handle it
        return api.post('/projects', formData);
    },
    updateProject: (id, data) => api.put(`/projects/${id}`, data),
    updateProjectCoverImage: (id, file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.put(`/projects/${id}/cover-image`, formData);
    },
    addGalleryImage: (id, file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post(`/projects/${id}/gallery-images`, formData);
    },
    deleteGalleryImage: (projectId, imageId) =>
        api.delete(`/projects/${projectId}/gallery-images/${imageId}`),
    deleteProject: (id) => api.delete(`/projects/${id}`)
};

// ==================== CONTACT ====================
export const contactService = {
    getContact: () => api.get('/contact'),
    updateContact: (data) => api.put('/contact', data)
};

export default api;
