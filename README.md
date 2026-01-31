# Architecture Portfolio Frontend

A modern, elegant, and professional one-page portfolio website built with **React 18** and pure CSS. Includes an admin panel for managing portfolio content.

## 🚀 Features

- **Modern One-Page Design** - Hero section, Projects showcase, Contact information
- **Dark Mode Toggle** - Smooth theme switching with localStorage persistence
- **Admin Panel** - Complete content management system
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Image Management** - Upload and manage profile pictures, backgrounds, and project galleries
- **JWT Authentication** - Secure admin access with token-based authentication
- **Project Gallery** - Up to 5 images per project with modal viewer
- **Clean Code** - SOLID principles, modular components, maintainable structure

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API integration
- **React Icons** - SVG icon library
- **Pure CSS** - Component-scoped styling (no Tailwind, Bootstrap, or Material-UI)
- **JavaScript (ES6+)** - No TypeScript

## 📋 Project Structure

```
src/
├── components/          # Public-facing components
│   ├── Navbar/
│   ├── Hero/
│   ├── Projects/
│   ├── Contact/
│   ├── Footer/
│   └── DarkModeToggle/
├── admin/              # Admin panel components
│   ├── Login/
│   ├── Dashboard/
│   ├── ProfileManagement/
│   ├── ProjectsManagement/
│   └── ContactManagement/
├── services/           # API integration
│   └── api.js
├── utils/              # Helper functions
│   └── auth.js
├── App.js              # Main app with routing
├── App.css             # Global styles & theme variables
└── index.js
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 14+ and npm
- Backend API running at `http://localhost:8080/api`

### Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Create a `.env` file (or use the existing one):
   ```env
   REACT_APP_API_BASE_URL=http://localhost:8080/api
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 API Integration

### Base URL
```
http://localhost:8080/api
```

### Authentication
JWT tokens are stored in localStorage and automatically added to all authenticated requests via Axios interceptors.

### Key Endpoints
- **POST** `/auth/login` - Admin login
- **GET** `/profile` - Fetch profile data
- **GET** `/projects` - Fetch all projects
- **GET** `/projects/:id` - Fetch single project details
- **GET** `/contact` - Fetch contact information
- **PUT** `/profile` - Update profile (protected)
- **POST** `/projects` - Create project (protected)
- **PUT** `/projects/:id` - Update project (protected)
- **POST** `/projects/:id/gallery-images` - Add gallery image (protected, max 5)
- **PUT** `/contact` - Update contact info (protected)

## 🎨 Design System

### Color Palette

**Light Mode:**
- Primary Background: `#F8F8F8`
- Surface: `#FFFFFF`
- Text Primary: `#1E1E1E`
- Text Secondary: `#5F5F5F`
- Accent Gold: `#B08D57`
- Accent Sage: `#8A8F6A`

**Dark Mode:**
- Primary Background: `#121212`
- Surface: `#1E1E1E`
- Text Primary: `#EAEAEA`
- Text Secondary: `#B0B0B0`
- Accent Gold: `#C2A875`

### Typography
- **Headings:** Playfair Display (serif)
- **Body:** Inter (sans-serif)
- All colors and transitions use CSS variables for easy theming

## 🔐 Admin Panel

### Login
- Navigate to `/admin`
- Enter credentials (from backend admin account)
- JWT token automatically stored in localStorage

### Dashboard Features

**Profile Management:**
- Edit name, bio, and section header
- Upload/delete profile picture and background image
- Image previews before upload

**Projects Management:**
- Create, read, update, delete projects
- Upload cover images
- Manage project gallery (up to 5 images per project)
- Delete individual gallery images

**Contact Management:**
- Update email and social media links
- Real-time preview of contact information
- URL validation

### Protected Routes
- Automatic redirect to login if token is missing or invalid
- Automatic logout and redirect if token expires (401 error)

## 🎯 Usage

### Public Website
1. Hero section displays profile info (name, bio, profile picture)
2. Projects grid shows all projects with covers
3. Click project card to view full details in modal
4. Contact section displays social media icons
5. Toggle dark mode with button in navbar

### Admin Panel
1. Login with credentials
2. Switch between Profile, Projects, and Contact tabs
3. Make changes and click Save
4. Changes are reflected immediately on public site

## 🔄 Authentication Flow

```
User Login → POST /auth/login → Receive JWT Token
  ↓
Store in localStorage
  ↓
Add to Authorization header (Bearer token) in subsequent requests
  ↓
If 401 error → Logout & Redirect to /admin
```

## 📱 Responsive Breakpoints

```css
Mobile: max-width 768px
Tablet: 769px to 1024px
Desktop: 1025px and above
```

## 🎬 Animation & Transitions

- Smooth scroll behavior on entire page
- Fade-in animations on components
- 0.3s ease transitions on all interactive elements
- Smooth hover effects on buttons and links
- Modal fade and scale on open/close

## 🚀 Performance Optimization

- Lazy image loading (add later)
- Component memoization where needed
- Efficient API calls with Axios
- CSS variables for theme switching (no re-renders)
- Debounced scroll events
- Code splitting for admin routes (React Router)

## 🐛 Troubleshooting

### API Connection Issues
- Ensure backend is running on `http://localhost:8080`
- Check `.env` file for correct API URL
- Check browser console for CORS errors

### Login Issues
- Verify credentials are correct
- Check if token is stored in localStorage
- Clear localStorage and try again: `localStorage.clear()`

### Image Upload Issues
- Check file size (should be under 10MB)
- Verify file format (JPEG, PNG, WebP)
- Check backend Cloudinary configuration

### Dark Mode Not Persisting
- Check if localStorage is enabled
- Look for browser settings blocking localStorage
- Clear browser cache and try again

## 📝 Key Files

| File | Purpose |
|------|---------|
| `src/App.js` | Main app with routing and dark mode state |
| `src/services/api.js` | Axios instance & all API calls |
| `src/utils/auth.js` | Authentication helper functions |
| `src/App.css` | Global styles & CSS variables |
| `.env` | Environment variables |

## 🔒 Security Considerations

- JWT tokens stored securely in localStorage (consider httpOnly cookies for production)
- Axios interceptors handle 401 errors automatically
- Protected routes require valid authentication
- API endpoints validate JWT on backend
- CORS configured on backend

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Axios](https://axios-http.com)
- [MDN CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

## 📄 License

This project is part of an architecture portfolio application. All rights reserved.

## 🤝 Contributing

For bug fixes or improvements, please create a pull request with:
- Clear description of changes
- Updated documentation if needed
- Tested functionality

## 📧 Support

For issues or questions, contact the development team or check the backend documentation.

---

**Built with ❤️ for aspiring architects** 🏗️
