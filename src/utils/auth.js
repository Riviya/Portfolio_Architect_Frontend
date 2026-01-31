// Authentication helper functions

export const getAuthToken = () => {
    return localStorage.getItem('authToken');
};

export const setAuthToken = (token) => {
    localStorage.setItem('authToken', token);
};

export const removeAuthToken = () => {
    localStorage.removeItem('authToken');
};

export const isAuthenticated = () => {
    return !!getAuthToken();
};

export const logout = () => {
    removeAuthToken();
    window.location.href = '/admin';
};
