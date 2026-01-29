# Portfolio Publishing Guide

## Complete Guide to Edit, Manage, and Publish Your Portfolio

---

## Table of Contents
1. [Admin Access Setup](#admin-access-setup)
2. [Editing Your Portfolio](#editing-your-portfolio)
3. [Image Management](#image-management)
4. [Publishing Your Portfolio](#publishing-your-portfolio)
5. [Password Protection](#password-protection)
6. [Custom Domain Setup](#custom-domain-setup)
7. [Troubleshooting](#troubleshooting)

---

## 1. Admin Access Setup

### First Time Setup

1. **Access the Admin Panel**
   - Open your browser and navigate to: `http://localhost:3000/admin/login`
   - Or when deployed: `https://your-domain.com/admin/login`

2. **Create Admin Account** (First time only)
   - You'll see an "Admin Setup" screen
   - Choose a username (e.g., `admin`, `yogesh`, etc.)
   - Create a strong password (min 8 characters recommended)
   - Click "Create Admin Account"
   - You'll be automatically logged in

3. **Login** (Subsequent times)
   - Enter your username and password
   - Click "Login to Dashboard"
   - You'll be redirected to the admin dashboard

---

## 2. Editing Your Portfolio

### Dashboard Overview

The admin dashboard has 5 main sections:

#### A. Personal Information
- **What you can edit:**
  - Full Name
  - Professional Title
  - Tagline
  - Bio/About Me
  - Contact Details (Email, Phone, LinkedIn)
  - Location
  - Stats (Years Experience, Projects Completed, Clients)

- **How to edit:**
  1. Click on "Personal Info" tab
  2. Edit any field
  3. Click "Save Changes" button
  4. You'll see a success message

#### B. Projects
- **What you can edit:**
  - Project Title & Subtitle
  - Category & Client
  - Thumbnail & Hero Images
  - Challenge & Solution descriptions
  - Project Process (Research, Ideation, Wireframing, Design)
  - Tags

- **How to edit:**
  1. Click on "Projects" tab
  2. Click on any project card to select it
  3. Edit the fields in the form below
  4. Upload new images using the upload button
  5. Click "Save Project"

- **Adding a new project:**
  - Currently projects are pre-loaded
  - To add more, contact your developer or use the API directly

#### C. Skills & Experience
- **Skills:**
  - Edit skill names
  - Adjust skill levels (0-100)
  - Visual progress bar updates automatically

- **Experience:**
  - Company name, role, period
  - Description
  - List of achievements
  - All fields are editable

#### D. Testimonials
- **What you can edit:**
  - Client quotes
  - Author name, role, company

- **How to manage:**
  - Edit existing testimonials
  - Click "Add Testimonial" to add new ones
  - Click trash icon to remove
  - Don't forget to "Save Changes"

#### E. Settings
- Color schemes (coming soon)
- Advanced configurations

---

## 3. Image Management

### Uploading Images

1. **For Project Images:**
   - Go to Projects tab
   - Select a project
   - Find the image field (Thumbnail or Hero Image)
   - Click the upload button (📤 icon)
   - Select image from your computer
   - Image will be uploaded and URL will update automatically
   - Click "Save Project"

2. **Supported Formats:**
   - JPG, JPEG
   - PNG
   - WebP
   - Max file size: 5MB recommended

3. **Image URLs:**
   - You can also paste direct URLs from image hosting services:
     - Unsplash
     - Pexels
     - Your own CDN
     - Cloudinary, etc.

### Image Best Practices
- **Project Thumbnails:** 1200x800px (3:2 ratio)
- **Hero Images:** 1920x1080px (16:9 ratio)
- **Optimize images before uploading** using:
  - TinyPNG (tinypng.com)
  - Squoosh (squoosh.app)

---

## 4. Publishing Your Portfolio

### Option A: Deploy on Emergent (Recommended)

**Your portfolio is already deployed on Emergent!**

1. **Access Your Live Site:**
   - Your portfolio is accessible at the URL provided by Emergent
   - Check your Emergent dashboard for the exact URL

2. **Admin Access:**
   - Add `/admin/login` to your URL
   - Example: `https://your-app.emergent.sh/admin/login`

3. **Making Changes:**
   - All changes made in the admin panel are immediately live
   - No need to redeploy
   - Just click "Save Changes" and refresh your portfolio page

### Option B: Deploy on Other Platforms

#### Vercel Deployment

1. **Prerequisites:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd /app/frontend
   vercel
   ```

3. **Environment Variables:**
   - Add `REACT_APP_BACKEND_URL` in Vercel dashboard
   - Point to your backend API URL

#### Netlify Deployment

1. **Build Settings:**
   - Build command: `yarn build`
   - Publish directory: `build`
   - Add environment variable: `REACT_APP_BACKEND_URL`

2. **Deploy:**
   - Connect your GitHub repository
   - Or drag and drop the `build` folder

---

## 5. Password Protection

### Method 1: Emergent Built-in Protection

If deployed on Emergent, you can enable password protection:

1. Go to Emergent Dashboard
2. Select your application
3. Navigate to Settings → Security
4. Enable "Password Protection"
5. Set your password
6. Save changes

**Visitors will need to enter the password to view your portfolio.**

### Method 2: Admin-Only Protection

The admin panel (`/admin/login`) is already password protected:
- Only you can access it with your admin credentials
- Public can view the portfolio at `/`
- Admin panel is at `/admin/login` and `/admin/dashboard`

### Method 3: Custom Full-Site Protection

To protect your entire portfolio:

1. **Add Basic Auth Middleware** (Backend)

Create `/app/backend/middleware/auth.py`:
```python
from fastapi import Request, HTTPException
from fastapi.security import HTTPBasic, HTTPBasicCredentials
import secrets

security = HTTPBasic()

USERNAME = "your_username"
PASSWORD = "your_password"

async def verify_credentials(credentials: HTTPBasicCredentials):
    correct_username = secrets.compare_digest(credentials.username, USERNAME)
    correct_password = secrets.compare_digest(credentials.password, PASSWORD)
    
    if not (correct_username and correct_password):
        raise HTTPException(
            status_code=401,
            detail="Incorrect credentials",
            headers={"WWW-Authenticate": "Basic"},
        )
    return credentials.username
```

2. **Apply to Routes:**
```python
from middleware.auth import verify_credentials

@app.get("/", dependencies=[Depends(verify_credentials)])
async def protected_route():
    return {"message": "Protected content"}
```

---

## 6. Custom Domain Setup

### On Emergent

1. **Purchase Domain** (if you don't have one):
   - GoDaddy, Namecheap, Google Domains, etc.

2. **Connect Domain in Emergent:**
   - Go to Emergent Dashboard
   - Select your application
   - Navigate to Settings → Domains
   - Click "Add Custom Domain"
   - Enter your domain (e.g., `yogeshkhaire.com`)
   - Follow the DNS configuration instructions

3. **Update DNS Records:**
   - Go to your domain registrar
   - Add the A records or CNAME provided by Emergent
   - Wait for propagation (5-60 minutes)

4. **SSL Certificate:**
   - Emergent automatically provisions SSL certificates
   - Your site will be accessible via HTTPS

### On Vercel/Netlify

1. **In Vercel Dashboard:**
   - Go to your project settings
   - Click "Domains"
   - Add your custom domain
   - Configure DNS as instructed

2. **In Netlify Dashboard:**
   - Go to Site settings → Domain management
   - Add custom domain
   - Follow DNS setup instructions

---

## 7. Troubleshooting

### Common Issues

#### Issue: "Portfolio not found" or Data not loading

**Solution:**
```bash
# Initialize portfolio data
cd /app/backend
python init_portfolio.py
```

#### Issue: Can't login to admin

**Solution:**
1. Clear browser cache and cookies
2. Try incognito/private mode
3. Check browser console for errors (F12)
4. Verify admin user exists in database

#### Issue: Images not uploading

**Solution:**
1. Check file size (should be < 5MB)
2. Verify file format (JPG, PNG, WebP only)
3. Check backend logs for errors
4. Ensure `/app/backend/uploads` directory exists

#### Issue: Changes not reflecting on live site

**Solution:**
1. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
2. Clear browser cache
3. Check if you clicked "Save Changes"
4. Verify the API endpoint is correct in environment variables

#### Issue: "Failed to save" errors

**Solution:**
1. Check backend server is running
2. Verify MongoDB connection
3. Check browser console for detailed error
4. Ensure all required fields are filled

### Getting Help

- **Check Logs:**
  ```bash
  # Backend logs
  tail -f /var/log/supervisor/backend.*.log
  
  # Frontend logs
  tail -f /var/log/supervisor/frontend.*.log
  ```

- **Browser Console:**
  - Press F12
  - Go to Console tab
  - Look for red error messages

---

## Quick Reference

### URLs
- **Live Portfolio:** `https://your-domain.com/`
- **Admin Login:** `https://your-domain.com/admin/login`
- **Admin Dashboard:** `https://your-domain.com/admin/dashboard`

### Key Features
- ✅ Edit personal information
- ✅ Manage projects (text, images, process)
- ✅ Update skills and experience
- ✅ Manage testimonials
- ✅ Upload images
- ✅ Real-time preview
- ✅ Mobile responsive admin panel
- ✅ Secure authentication

### Backup Your Data

Regularly export your portfolio data:

```bash
# Export MongoDB data
mongodump --uri="your_mongo_url" --db=portfolio_db --out=/backup

# Backup uploads
cp -r /app/backend/uploads /backup/uploads
```

---

## Support

For additional help or custom features:
1. Check the troubleshooting section
2. Review browser console errors
3. Check backend server logs
4. Contact your developer

---

**Your portfolio is now fully editable and ready to publish! 🎉**

Remember:
- Always click "Save Changes" after editing
- Test changes before sharing your portfolio
- Keep your admin credentials secure
- Regularly backup your data