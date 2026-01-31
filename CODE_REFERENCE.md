# 📖 Frontend Architecture & Code Reference

## Project Architecture Overview

```
Architecture Portfolio
│
├── Public Website (One Page)
│   ├── Navigation (sticky)
│   ├── Hero Section (profile)
│   ├── Projects Grid (with modal)
│   ├── Contact Section (social)
│   └── Footer
│
├── Admin Panel (Protected)
│   ├── Login Page
│   ├── Dashboard
│   │   ├── Profile Management
│   │   ├── Projects Management
│   │   └── Contact Management
│   └── Protected Routes
│
└── Services & Utilities
    ├── API Service (Axios)
    ├── Authentication
    └── Theme Management
```

---

## Component Hierarchy

```
App
├── Navbar (sticky)
├── Hero
├── Projects
│   └── ProjectCard
│   └── ProjectModal
│       ├── Gallery Viewer
│       └── Gallery Thumbnails
├── Contact
├── Footer
└── DarkModeToggle

Admin Routes
├── Login
└── Dashboard
    ├── Sidebar
    ├── ProfileManagement
    ├── ProjectsManagement
    └── ContactManagement
```

---

## Data Flow Diagram

```
Public Site
│
├─ Load Profile Data (Hero)
│  └─ GET /profile
│
├─ Load Projects (Projects Grid)
│  └─ GET /projects
│     └─ On Click → GET /projects/:id (Modal)
│
└─ Load Contact (Contact Section)
   └─ GET /contact

Admin Panel
│
├─ Login
│  └─ POST /auth/login → Store JWT
│
├─ Profile Management
│  ├─ GET /profile
│  ├─ PUT /profile (update info)
│  ├─ PUT /profile/profile-picture (upload)
│  └─ DELETE /profile/profile-picture (delete)
│
├─ Projects Management
│  ├─ GET /projects
│  ├─ POST /projects (create)
│  ├─ PUT /projects/:id (update)
│  ├─ POST /projects/:id/gallery-images (add)
│  └─ DELETE /projects/:id (delete)
│
└─ Contact Management
   ├─ GET /contact
   └─ PUT /contact (update)
```

---

## Key Code Patterns

### Pattern 1: API Service with Axios

```javascript
// src/services/api.js

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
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

// Service methods
export const profileService = {
  getProfile: () => api.get('/profile'),
  updateProfile: (data) => api.put('/profile', data)
};
```

### Pattern 2: Component with API Calls

```javascript
// src/components/Hero/Hero.js

import { useEffect, useState } from 'react';
import { profileService } from '../../services/api';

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

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <section className="hero">
      {/* Content */}
    </section>
  );
};

export default Hero;
```

### Pattern 3: Form with Validation

```javascript
// src/admin/ContactManagement/ContactManagement.js

const [formData, setFormData] = useState({
  email: '',
  instagram: '',
  facebook: ''
});

const handleInputChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};

const validateUrls = () => {
  const urlPattern = /^(https?:\/\/)?.+\..+/;
  for (const field of ['instagram', 'facebook']) {
    if (formData[field] && !urlPattern.test(formData[field])) {
      setError(`Invalid URL for ${field}`);
      return false;
    }
  }
  return true;
};

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateUrls()) return;
  
  try {
    await contactService.updateContact(formData);
    setSuccess('Updated successfully!');
  } catch (err) {
    setError(err.response?.data?.message || 'Failed');
  }
};
```

### Pattern 4: File Upload with Preview

```javascript
// ProfileManagement.js

const [imagePreview, setImagePreview] = useState(null);

const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  }
};

const handleUpload = async () => {
  const file = document.getElementById('fileInput').files[0];
  if (!file) return;

  try {
    const formData = new FormData();
    formData.append('file', file);
    await profileService.uploadProfilePicture(file);
    setSuccess('Uploaded!');
  } catch (err) {
    setError(err.response?.data?.message);
  }
};

// JSX
<input type="file" id="fileInput" onChange={handleImageChange} />
{imagePreview && <img src={imagePreview} alt="Preview" />}
<button onClick={handleUpload}>Upload</button>
```

### Pattern 5: Protected Route

```javascript
// src/App.js

const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? 
    children : 
    <Navigate to="/admin" replace />;
};

// Usage
<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Pattern 6: Dark Mode with CSS Variables

```javascript
// src/App.js

const [darkMode, setDarkMode] = useState(
  localStorage.getItem('darkMode') === 'true'
);

useEffect(() => {
  localStorage.setItem('darkMode', darkMode);
  document.body.className = darkMode ? 'dark-mode' : 'light-mode';
}, [darkMode]);
```

```css
/* src/App.css */

:root {
  --bg-primary: #F8F8F8;
  --text-primary: #1E1E1E;
}

body.dark-mode {
  --bg-primary: #121212;
  --text-primary: #EAEAEA;
}

/* Components use variables */
.component {
  background: var(--bg-primary);
  color: var(--text-primary);
  transition: background 0.3s, color 0.3s;
}
```

### Pattern 7: Modal Component

```javascript
// src/components/Projects/ProjectModal.js

const ProjectModal = ({ projectId, onClose }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={handleBackdropClick}
    >
      <div className="modal">
        <button className="modal-close" onClick={onClose}>×</button>
        {/* Modal content */}
      </div>
    </div>
  );
};
```

### Pattern 8: Responsive Grid

```css
/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## State Management Patterns

### Local Component State
```javascript
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState({ name: '' });
```

### With UseEffect
```javascript
useEffect(() => {
  fetchData();
}, []); // Run once on mount

useEffect(() => {
  // Watch darkMode
}, [darkMode]);
```

### Error Handling Pattern
```javascript
const [error, setError] = useState('');

try {
  setError('');
  const response = await api.call();
  // Success
} catch (err) {
  setError(err.response?.data?.message || 'Generic error');
}
```

---

## API Response Patterns

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "id": 1,
    "name": "John"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": []
}
```

### Login Response
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "tokenType": "Bearer",
    "username": "admin"
  }
}
```

---

## CSS Organization

### One CSS File Per Component
```
Component.js     ← Component logic
Component.css    ← Scoped styles (includes dark mode)
```

### CSS Structure
```css
/* Default light mode */
.component {
  background: var(--bg-surface);
  color: var(--text-primary);
}

/* Dark mode overrides */
body.dark-mode .component {
  background: var(--bg-surface-dark);
  color: var(--text-primary-dark);
}

/* Responsive */
@media (max-width: 768px) {
  .component {
    padding: 1rem;
  }
}
```

---

## Directory Navigation

```
Frontend/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.js         ← Component
│   │   │   └── Navbar.css        ← Styles
│   │   ├── Hero/
│   │   │   ├── Hero.js
│   │   │   └── Hero.css
│   │   ├── Projects/
│   │   │   ├── Projects.js       ← Main component
│   │   │   ├── ProjectCard.js    ← Sub-component
│   │   │   ├── ProjectModal.js   ← Sub-component
│   │   │   └── Projects.css      ← All styles
│   │   └── ...
│   ├── admin/
│   │   ├── Login/
│   │   ├── Dashboard/
│   │   ├── ProfileManagement/
│   │   ├── ProjectsManagement/
│   │   └── ContactManagement/
│   ├── services/
│   │   └── api.js               ← All API calls
│   ├── utils/
│   │   └── auth.js              ← Auth helpers
│   ├── App.js                   ← Main app
│   ├── App.css                  ← Global styles
│   └── index.js                 ← Entry point
├── public/
│   └── index.html
├── .env                         ← Config
├── package.json
└── README.md
```

---

## Import Patterns

### Component Imports
```javascript
import Component from './components/MyComponent/MyComponent';
import './components/MyComponent/MyComponent.css';
```

### Service Imports
```javascript
import { profileService } from '../../services/api';
```

### Utility Imports
```javascript
import { isAuthenticated, logout } from '../../utils/auth';
```

### React/Router Imports
```javascript
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FaIcon } from 'react-icons/fa';
```

---

## Common Tasks & Solutions

### Task: Change Primary Color
**File:** `src/App.css`
```css
--accent-gold: #B08D57;  /* Change this */
```

### Task: Add New Project Field
**Files to update:**
1. Backend model (add field)
2. `src/services/api.js` (add to request)
3. ProjectCard component (display field)
4. ProjectsManagement form (edit field)

### Task: Change Font
**File:** `public/index.html`
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap">
```

### Task: Add Loading Spinner
```javascript
{loading && <div className="spinner"></div>}
```

### Task: Add Toast Notifications
Use state for alerts:
```javascript
const [success, setSuccess] = useState('');
// Show: setSuccess('Message')
// Hide: setTimeout(() => setSuccess(''), 3000)
```

---

## Performance Tips

1. **Use React.memo for heavy components**
   ```javascript
   export default React.memo(ProjectCard);
   ```

2. **Lazy load admin routes**
   ```javascript
   const Dashboard = lazy(() => import('./admin/Dashboard/Dashboard'));
   ```

3. **Debounce search**
   ```javascript
   const debounce = (fn, delay) => {
     let timeout;
     return (...args) => {
       clearTimeout(timeout);
       timeout = setTimeout(() => fn(...args), delay);
     };
   };
   ```

4. **Use CSS variables for theme (no re-renders)**
   ```css
   /* No component re-render needed */
   body.dark-mode { --color: #fff; }
   ```

---

## Debugging Tips

### Check Token
```javascript
// Console
localStorage.getItem('authToken')
```

### Check Dark Mode
```javascript
// Console
localStorage.getItem('darkMode')
// Or check DOM
document.body.className
```

### Network Requests
1. Open DevTools (F12)
2. Network tab
3. Look for API calls
4. Check request headers and response

### Error Messages
Check browser console for:
- CORS errors
- 401 Unauthorized
- Network timeouts
- Component warnings

---

This reference guide covers the entire frontend architecture and provides solutions for common tasks. Use it alongside the code files for complete understanding.
