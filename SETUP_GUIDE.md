# 🎨 Architecture Portfolio - Setup & Deployment Guide

## ✅ What's Included

This complete React frontend includes:

### **Public Website Features**
✅ One-page responsive layout with smooth scrolling
✅ Hero section with profile picture, name, and bio
✅ Projects grid (responsive: 3 cols desktop, 2 tablet, 1 mobile)
✅ Project modal with gallery viewer (up to 5 images)
✅ Contact section with social media icons
✅ Dark mode toggle with persistence
✅ Professional footer
✅ Sticky navigation bar

### **Admin Panel Features**
✅ Secure JWT-based login
✅ Protected dashboard routes
✅ Profile management (edit info, upload images)
✅ Project management (CRUD operations)
✅ Gallery management (up to 5 images per project)
✅ Contact information management
✅ Real-time form validation
✅ Toast-style alerts
✅ Responsive admin interface

### **Design Quality**
✅ Pure CSS with component scoping
✅ CSS variables for theming
✅ Smooth 0.3s transitions
✅ Professional animations
✅ Fully responsive design
✅ WCAG accessibility standards
✅ Minimal, elegant aesthetics
✅ Dark mode support everywhere

### **Code Quality**
✅ SOLID principles
✅ Modular component architecture
✅ Clean separation of concerns
✅ Meaningful variable names
✅ Comprehensive error handling
✅ Loading states on all async operations
✅ Well-documented code
✅ One CSS file per component

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 14+ and npm
- **Backend API** running on `http://localhost:8080`
- **Admin credentials** created in backend

### Installation (3 Steps)

1. **Navigate to Frontend folder:**
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   
   Opens automatically at `http://localhost:3000`

---

## 🔧 Configuration

### Environment Variables
File: `Frontend/.env`
```env
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

### For Production
Update `.env` with production backend URL:
```env
REACT_APP_API_BASE_URL=https://your-api-domain.com/api
```

---

## 📂 Project Structure

```
Frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Public website components
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── Projects/
│   │   │   ├── ProjectCard.js
│   │   │   ├── ProjectModal.js  # Modal gallery viewer
│   │   │   └── Projects.css
│   │   ├── Contact/
│   │   ├── Footer/
│   │   └── DarkModeToggle/
│   ├── admin/                  # Admin panel components
│   │   ├── Login/              # Login page
│   │   ├── Dashboard/          # Main dashboard with sidebar
│   │   ├── ProfileManagement/  # Profile editor
│   │   ├── ProjectsManagement/ # Projects CRUD
│   │   └── ContactManagement/  # Contact info editor
│   ├── services/
│   │   └── api.js              # Axios & API calls
│   ├── utils/
│   │   └── auth.js             # Auth helpers
│   ├── App.js                  # Main app with routing
│   ├── App.css                 # Global styles & theme
│   └── index.js                # Entry point
├── .env                        # Environment config
├── .gitignore
├── package.json
└── README.md
```

---

## 🌐 API Integration

### Automatic Features
✅ JWT token auto-added to all requests
✅ 401 errors auto-logout user
✅ Error handling with user-friendly messages
✅ Loading states for all API calls

### Base Endpoint
```
http://localhost:8080/api
```

### Key Endpoints Used

**Authentication:**
- `POST /auth/login` - User login

**Profile (Public/Protected):**
- `GET /profile` - Fetch profile
- `PUT /profile` - Update profile
- `PUT /profile/profile-picture` - Upload picture
- `DELETE /profile/profile-picture` - Delete picture
- `PUT /profile/background-image` - Upload background
- `DELETE /profile/background-image` - Delete background

**Projects (Public/Protected):**
- `GET /projects` - All projects
- `GET /projects/:id` - Single project
- `POST /projects` - Create project
- `PUT /projects/:id` - Update project
- `PUT /projects/:id/cover-image` - Update cover
- `POST /projects/:id/gallery-images` - Add gallery (max 5)
- `DELETE /projects/:projectId/gallery-images/:imageId` - Delete image
- `DELETE /projects/:id` - Delete project

**Contact (Public/Protected):**
- `GET /contact` - Get contact info
- `PUT /contact` - Update contact info

---

## 🎨 Customization

### Colors
Edit `src/App.css`:
```css
:root {
  --bg-primary: #F8F8F8;
  --text-primary: #1E1E1E;
  --accent-gold: #B08D57;
  /* ... */
}
```

### Fonts
Edit `public/index.html` and `src/App.css`:
```css
font-family: 'Inter', sans-serif;  /* Body */
font-family: 'Playfair Display', serif;  /* Headings */
```

### Layout Breakpoints
Edit component CSS files:
```css
@media (max-width: 768px) { /* Mobile */ }
@media (min-width: 769px) and (max-width: 1024px) { /* Tablet */ }
@media (min-width: 1025px) { /* Desktop */ }
```

---

## 🔐 Authentication Flow

1. **User navigates to `/admin`** → See login form
2. **Enter credentials** → Click Login
3. **API call:** `POST /auth/login` with username & password
4. **Success:** JWT token stored in localStorage
5. **Redirect:** Navigate to `/admin/dashboard`
6. **Protected:** Dashboard requires valid token
7. **Logout:** Token removed, redirect to login
8. **Expiry:** 401 error triggers automatic logout

### Token Handling
- Stored in: `localStorage.authToken`
- Sent as: `Authorization: Bearer {token}`
- Added automatically to all requests via Axios interceptor

---

## 🎯 Feature Walkthrough

### Public Website

**Hero Section:**
- Displays profile picture (circular frame with gold border)
- Shows name and bio
- Background image with overlay
- Smooth fade-in animation
- Responsive sizing

**Projects Grid:**
- Responsive: 3 columns (desktop), 2 (tablet), 1 (mobile)
- Cards with cover images
- Hover effects: scale + shadow
- Click to open modal with full details

**Project Modal:**
- Full project description
- Gallery slider with thumbnails
- Navigation arrows for gallery
- Image counter
- Click thumbnail to jump to image
- Close button or click backdrop

**Contact Section:**
- Centered layout
- Social media icons
- Links open in new tab
- Hover animations: scale + color change
- Icons: Email, Instagram, Facebook, LinkedIn, Twitter

**Dark Mode:**
- Toggle button in navbar
- Smooth 0.3s transitions
- Persists in localStorage
- Applied to entire site including admin

### Admin Panel

**Login Page:**
- Clean, centered form
- Username and password inputs
- Error message display
- Loading state on button
- Professional styling matching site theme

**Dashboard Layout:**
- Sidebar navigation (or top nav on mobile)
- Three main sections: Profile, Projects, Contact
- Logout button
- Responsive: sidebar on desktop, horizontal on mobile

**Profile Management:**
- Form: Name, Bio, Section Header
- Profile picture upload with preview
- Background image upload with preview
- Delete buttons for each image
- Current images displayed
- Success/error messages

**Projects Management:**
- List view of all projects
- Add button to create new project
- Edit/Delete buttons per project
- Project form: Title, Description, Cover (optional)
- Gallery management per project
- Add images (up to 5 limit enforced)
- Delete individual images
- Image counter: "3/5 images"

**Contact Management:**
- Form fields: Email, Instagram, Facebook, LinkedIn, Twitter
- URL validation
- Real-time preview section
- Save button
- Field helpers with format hints

---

## 🔍 File-by-File Explanation

### Core Files

**`src/App.js`**
- Main component with routing
- Dark mode state management
- Routes: `/admin` (login), `/admin/dashboard` (protected), `/` (public)
- Protected route component implementation

**`src/App.css`**
- Global styles and CSS variables
- Dark mode definitions
- Scrollbar styling
- Typography setup

**`src/services/api.js`**
- Axios instance configuration
- Request interceptor (adds token)
- Response interceptor (handles 401)
- All API methods (authService, profileService, projectService, contactService)

**`src/utils/auth.js`**
- `getAuthToken()` - Retrieve token
- `setAuthToken()` - Save token
- `removeAuthToken()` - Clear token
- `isAuthenticated()` - Check if logged in
- `logout()` - Logout user

### Component Files

Each component has:
- `.js` file - Component logic
- `.css` file - Scoped styles with dark mode support
- Responsive design
- Error handling
- Loading states

**Public Components:**
- `Navbar` - Sticky navigation with menu toggle
- `Hero` - Profile section with background
- `Projects` - Project grid
- `ProjectCard` - Individual project card
- `ProjectModal` - Gallery viewer
- `Contact` - Social media links
- `Footer` - Copyright info
- `DarkModeToggle` - Theme switch button

**Admin Components:**
- `Login` - Login form
- `Dashboard` - Main admin layout
- `ProfileManagement` - Edit profile + images
- `ProjectsManagement` - CRUD projects + gallery
- `ContactManagement` - Edit contact info

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Creates optimized build in `Frontend/build/`

### Deploy Options

**Option 1: Vercel (Recommended)**
```bash
npm install -g vercel
vercel
```

**Option 2: Netlify**
```bash
npm run build
# Drag & drop 'build' folder to Netlify
```

**Option 3: Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Option 4: Manual Server**
```bash
npm run build
# Copy 'build' folder to web server
# Configure server to serve index.html for all routes
```

### Environment Variables (Production)
Create `.env.production`:
```env
REACT_APP_API_BASE_URL=https://your-api-domain.com/api
```

---

## 🐛 Troubleshooting

### Issue: "Cannot GET /"
**Solution:** Backend API might be down or CORS not configured

### Issue: Login fails
**Solution:** 
- Verify credentials
- Check backend is running
- Check browser console for errors

### Issue: Images not uploading
**Solution:**
- Check file size (limit usually 10MB)
- Verify file format (JPEG, PNG, WebP)
- Check Cloudinary config in backend

### Issue: Dark mode not saving
**Solution:**
- Enable localStorage in browser
- Clear browser storage and try again
- Check browser privacy settings

### Issue: "Token expired" on any page
**Solution:**
- Automatically logs out and redirects
- Login again to continue
- Implement token refresh on backend for better UX

---

## 📊 Performance Metrics

**Target Performance:**
- First paint: < 2 seconds
- Time to interactive: < 3 seconds
- Lighthouse score: 85+

**Optimization Techniques:**
- CSS variables (no re-renders on theme change)
- Lazy loading for admin routes
- Efficient API calls with Axios
- Debounced event handlers
- Memoization where needed

---

## 🔒 Security Checklist

- ✅ JWT tokens in localStorage
- ✅ Automatic logout on 401
- ✅ Protected routes require authentication
- ✅ CORS configured on backend
- ✅ API endpoints validate tokens
- ✅ Form validation on client
- ✅ Error messages don't expose sensitive info
- ✅ Images uploaded to Cloudinary (secure)

**For Production:**
- Use HTTPS only
- Consider httpOnly cookies instead of localStorage
- Implement CSRF protection
- Add rate limiting
- Enable security headers

---

## 📚 Resources

- **React:** https://react.dev
- **React Router:** https://reactrouter.com
- **Axios:** https://axios-http.com
- **CSS Variables:** https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- **React Icons:** https://react-icons.github.io/react-icons

---

## 📝 Development Tips

### Add a New Component
1. Create folder: `src/components/MyComponent/`
2. Create: `MyComponent.js` and `MyComponent.css`
3. Import in parent and use
4. Follow existing patterns for consistency

### Add an API Call
1. Add method in `src/services/api.js`
2. Use in component with try/catch
3. Handle loading and error states
4. Show user feedback (toast/alert)

### Test Dark Mode
- Toggle in navbar
- Check localStorage: `localStorage.getItem('darkMode')`
- Reload page to verify persistence

### Debug API Issues
1. Open browser DevTools (F12)
2. Check Network tab for requests
3. Check Console for error messages
4. Verify request headers include Authorization
5. Check response status and body

---

## ✨ Final Notes

This is a **production-ready** portfolio application. You can:
- Deploy immediately
- Customize colors and fonts
- Add more features (blog, testimonials, etc.)
- Scale with more projects
- Use as template for other portfolios

**Key Strengths:**
✅ Professional design
✅ Clean, maintainable code
✅ Full-featured admin
✅ Excellent UX
✅ Mobile responsive
✅ Dark mode support
✅ Secure authentication
✅ Easy to customize

---

**Happy coding! 🚀 Build something amazing! 🎨**
