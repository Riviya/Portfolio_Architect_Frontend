# 🚀 Deployment Guide

## Quick Deployment Links
- **Vercel** (Recommended) - Easiest for React apps
- **Netlify** - Great alternative, drag & drop
- **Docker** - For container deployment
- **Traditional Server** - Standard web hosting

---

## Option 1: Vercel (RECOMMENDED) ⭐

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
cd Frontend
vercel
```

### Step 3: Follow Prompts
- Confirm project settings
- Link to GitHub (optional)
- Set environment variables:
  ```
  REACT_APP_API_BASE_URL=https://your-api-domain.com/api
  ```
- Done! URL provided

### Environment Variables in Vercel Dashboard
1. Go to Project Settings
2. Environment Variables
3. Add:
   ```
   Name: REACT_APP_API_BASE_URL
   Value: https://your-api-domain.com/api
   ```
4. Redeploy

### Automatic Deployments (Optional)
Connect GitHub repo for auto-deploy on push

---

## Option 2: Netlify

### Step 1: Build
```bash
cd Frontend
npm run build
```

### Step 2: Deploy
1. Go to [netlify.com](https://netlify.com)
2. Create new site
3. Drag & drop `build` folder
4. Set environment variables:
   ```
   REACT_APP_API_BASE_URL=https://your-api-domain.com/api
   ```

### GitHub Integration (Optional)
1. Connect GitHub repo
2. Select branch to deploy
3. Auto-deploy on push

---

## Option 3: Docker

### Step 1: Create Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG REACT_APP_API_BASE_URL=http://localhost:8080/api
ENV REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

### Step 2: Build Image
```bash
docker build -t portfolio-frontend:latest \
  --build-arg REACT_APP_API_BASE_URL=https://your-api.com/api \
  .
```

### Step 3: Run Container
```bash
docker run -p 3000:3000 \
  -e REACT_APP_API_BASE_URL=https://your-api.com/api \
  portfolio-frontend:latest
```

### Deploy to Docker Hub
```bash
docker tag portfolio-frontend:latest username/portfolio-frontend:latest
docker push username/portfolio-frontend:latest
```

---

## Option 4: Traditional Web Server

### Step 1: Build
```bash
npm run build
```

### Step 2: Copy to Server
```bash
# Copy the 'build' folder to your web server
scp -r build/ user@server:/var/www/portfolio
```

### Step 3: Configure Web Server

#### Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /var/www/portfolio/build;
    index index.html;
    
    # SPA routing - send all requests to index.html
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(?:js|css|jpg|png|gif|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### Apache
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /var/www/portfolio/build
    
    <Directory /var/www/portfolio/build>
        Options -MultiViews
        RewriteEngine On
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteRule ^ index.html [QSA,L]
    </Directory>
</VirtualHost>
```

### Step 4: Enable HTTPS
```bash
# Using Let's Encrypt with Certbot
sudo certbot --nginx -d your-domain.com
```

---

## Pre-Deployment Checklist

### Code Ready
- [ ] All features tested locally
- [ ] Dark mode works
- [ ] Admin login works
- [ ] Image uploads work
- [ ] No console errors
- [ ] Responsive design tested

### Configuration
- [ ] `.env` updated with production API URL
- [ ] `.gitignore` includes `node_modules`
- [ ] No sensitive data in code
- [ ] Environment variables set

### Backend Ready
- [ ] Backend API running
- [ ] API endpoints working
- [ ] CORS configured
- [ ] Cloudinary setup complete
- [ ] Admin credentials created
- [ ] Database tables created

### Deployment
- [ ] Build succeeds: `npm run build`
- [ ] Build folder created successfully
- [ ] No warnings or errors

---

## Environment Variables for Production

### `.env.production`
```env
REACT_APP_API_BASE_URL=https://your-api-domain.com/api
```

### In Deployment Platform
Each platform has different ways to set variables:

**Vercel:** Project Settings → Environment Variables
**Netlify:** Site settings → Build & deploy → Environment
**Docker:** Use `--build-arg` or `-e` flags
**Server:** Create `.env` in root or set in web server config

---

## Production Best Practices

### Security
- [ ] Use HTTPS only (SSL certificate)
- [ ] Set security headers:
  ```
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Content-Security-Policy: default-src 'self'
  ```
- [ ] CORS properly configured on backend
- [ ] Rate limiting on API

### Performance
- [ ] Enable compression (gzip)
- [ ] Cache static assets
- [ ] Use CDN for images
- [ ] Minify CSS/JS (done by `npm run build`)

### Monitoring
- [ ] Set up error tracking (Sentry, LogRocket)
- [ ] Monitor API performance
- [ ] Check deployment logs
- [ ] Set up alerts

---

## Troubleshooting Deployment

### Issue: Build Fails
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: CORS Errors
**Solution:** Backend must have:
```java
@CrossOrigin(origins = "*")  // or specific domain
```

### Issue: 404 on Page Refresh
**Solution:** Web server not configured for SPA
- Nginx: Use `try_files`
- Apache: Use rewrite rules
- Vercel/Netlify: Auto-configured

### Issue: Environment Variables Not Working
**Solution:**
- Must rebuild/redeploy after changing `.env`
- Check variable name prefix: `REACT_APP_`
- Restart server/container

### Issue: Images Not Loading
**Solution:**
- Check Cloudinary is configured on backend
- Verify image URLs are complete
- Check CORS headers

### Issue: Admin Login Fails
**Solution:**
- Verify backend is running
- Check API URL in `.env`
- Verify credentials exist in database
- Check JWT secret configured

---

## Post-Deployment

### Test Deployment
1. Visit website
2. Check all pages load
3. Test dark mode
4. Test navigation
5. Login to admin
6. Upload test image
7. Create test project
8. Check responsive design

### Monitoring
- Check error logs
- Monitor uptime
- Track performance
- Review user feedback

### Maintenance
- Keep dependencies updated
- Backup database regularly
- Monitor server resources
- Update SSL certificates

---

## Rollback Procedure

### Vercel
1. Deployment page
2. Select previous deployment
3. Click "Promote to Production"

### Netlify
1. Deploys page
2. Select previous deploy
3. Click "Publish deploy"

### Docker/Server
```bash
# Previous version
docker run -p 3000:3000 portfolio-frontend:v1.0
```

---

## Performance Optimization

### After Deployment
- [ ] Test with Lighthouse
- [ ] Check Core Web Vitals
- [ ] Optimize images
- [ ] Enable caching
- [ ] Minify assets

### Monitor with
- Google PageSpeed Insights
- WebPageTest
- New Relic
- Datadog

---

## Domain Setup

### Connect Custom Domain

**Vercel:**
1. Project Settings → Domains
2. Add domain
3. Update DNS records

**Netlify:**
1. Site settings → Domain
2. Add custom domain
3. Update DNS records

**DNS Records to Add:**
```
Type: CNAME
Name: your-domain.com
Value: your-deployment.vercel.app
```
Or appropriate value for your platform

---

## SSL Certificate

### Let's Encrypt (Free)
```bash
# Linux
sudo apt-get install certbot
sudo certbot certonly --standalone -d your-domain.com

# Result: /etc/letsencrypt/live/your-domain.com/
```

### Auto-renewal
```bash
sudo crontab -e
# Add: 0 0 1 * * certbot renew --quiet
```

### Vercel/Netlify
Auto-provided with HTTPS

---

## CI/CD Pipeline Example

### GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    - run: npm install
    - run: npm run build
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## Monitoring & Alerts

### Uptime Monitoring
- UptimeRobot (free)
- Pingdom
- StatusPage.io

### Error Tracking
- Sentry
- LogRocket
- Bugsnag

### Analytics
- Google Analytics
- Mixpanel
- Amplitude

---

## Support & Troubleshooting

### Common Issues & Solutions
| Issue | Solution |
|-------|----------|
| Build fails | Clear cache, reinstall deps |
| CORS errors | Configure backend CORS |
| 404 on refresh | Configure SPA routing |
| Env vars not working | Rebuild/redeploy |
| Images not loading | Check Cloudinary config |
| Login fails | Verify backend running |

### Getting Help
1. Check deployment logs
2. Read platform documentation
3. Check backend logs
4. Review browser console
5. Contact support

---

## Deployment Timeline

### Typical Timeline
- Setup environment: 5 min
- Build: 2 min
- Deploy: 1 min
- Propagate DNS: 5-30 min
- **Total: 15-40 minutes**

### First Deployment
- Setup platform account: 5 min
- Connect repo: 2 min
- Configure env vars: 2 min
- Deploy: 3 min
- **Total: 12 minutes**

---

## Scaling Considerations

### When to Scale
- > 10,000 users/month → Use CDN
- > 100 requests/sec → Load balancing
- > 1GB data → Database optimization

### Scaling Options
1. **CDN** - Cloudflare, Fastly
2. **Load Balancer** - AWS ALB, Nginx
3. **Database** - Caching layer, indexing
4. **Cache** - Redis, Memcached

---

## Keeping Updated

### Regular Maintenance
```bash
# Check for updates monthly
npm outdated

# Update safely
npm update

# Major version update
npm install react@latest
```

### Security Updates
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Force fix major changes
npm audit fix --force
```

---

*Deployment Guide Complete*

Choose your deployment method, follow the steps, and you'll be live in minutes! 🚀
