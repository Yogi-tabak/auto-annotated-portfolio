# Portfolio Update & Deployment Guide

## ✅ What's Been Done

### 1. Extracted ALL Images from Your PDF
- **43 project images** extracted from your portfolio PDF
- **7 key project pages** rendered as high-quality screenshots
- All stored in `/app/backend/uploads/portfolio-images/`
- Accessible via URLs like: `http://localhost:8001/uploads/portfolio-images/page07_img01.jpeg`

### 2. Complete Portfolio Data Loaded
- ✅ All 7 projects with full descriptions
- ✅ All 24+ years experience (5 companies)
- ✅ All 11 certifications
- ✅ Complete skills list (40+ skills)
- ✅ Your professional summary and bio

### 3. Admin Editing System Ready
- **Login:** http://localhost:3000/admin/login
- **Username:** `admin`
- **Password:** `admin123`

## 🎨 How to Edit Everything

### Method 1: Admin Dashboard (Recommended)

1. **Login**
   ```
   http://localhost:3000/admin/login
   Username: admin
   Password: admin123
   ```

2. **Edit Personal Info**
   - Go to "Personal Info" tab
   - Change name, title, bio, contact details
   - Update stats (years experience, projects, clients)
   - Click "Save Changes"

3. **Edit Projects**
   - Go to "Projects" tab
   - Click any project card to edit
   - Change titles, descriptions, images
   - Upload new screenshots from your computer
   - Or paste image URLs
   - Click "Save Project"

4. **Replace Images**
   - Click project to edit
   - Find image field (Thumbnail/Hero Image)
   - **Option A:** Click upload button, choose file
   - **Option B:** Paste URL of PDF-extracted image:
     ```
     http://localhost:8001/uploads/portfolio-images/page07_img01.jpeg
     ```
   - Click "Save Project"

5. **Edit Skills & Experience**
   - Go to "Skills & Experience" tab
   - Edit skill names and levels
   - Update company info, roles, achievements
   - Click "Save Changes"

6. **Edit Testimonials**
   - Go to "Testimonials" tab
   - Edit existing or add new
   - Click "Save Changes"

### Method 2: Direct File Edit (Advanced)

Edit `/app/frontend/src/data/mock.js` directly and update:
- Project descriptions
- Image URLs
- Personal information
- Skills and experience

Then the database will be updated automatically on next page load.

## 📸 Using Your PDF Images

Your extracted images are available at these URLs:

**Project 1 - IBM Cloud Innovate:**
- Page 7: `http://localhost:8001/uploads/portfolio-images/page07_img01.jpeg`
- Page 8: `http://localhost:8001/uploads/portfolio-images/page08_img01.jpeg`
- Page 9: `http://localhost:8001/uploads/portfolio-images/page09_img01.jpeg`

**Project 2 - IBM PartnerWorld:**
- Page 13: `http://localhost:8001/uploads/portfolio-images/page13_img01.jpeg`
- Page 14: `http://localhost:8001/uploads/portfolio-images/page14_img01.jpeg`

**Project 3 - Unilever CityScape:**
- Page 17: `http://localhost:8001/uploads/portfolio-images/page17_img01.jpeg`
- Page 18: `http://localhost:8001/uploads/portfolio-images/page18_img01.jpeg`

**Project 4 - Indosat Dolphin:**
- Page 22: `http://localhost:8001/uploads/portfolio-images/page22_img01.jpeg`
- Page 25: `http://localhost:8001/uploads/portfolio-images/page25_img01.jpeg`

**Project 5 - WSP CIECC:**
- Page 30: `http://localhost:8001/uploads/portfolio-images/page30_img01.jpeg`
- Page 31: `http://localhost:8001/uploads/portfolio-images/page31_img01.jpeg`

**Project 6 - Saipem DDC:**
- Page 32: `http://localhost:8001/uploads/portfolio-images/page32_img01.jpeg`
- Page 33: `http://localhost:8001/uploads/portfolio-images/page33_img01.jpeg`

**Project 7 - DaiwaHouse DCDT:**
- Page 37: `http://localhost:8001/uploads/portfolio-images/page37_img01.jpeg`
- Page 38: `http://localhost:8001/uploads/portfolio-images/page38_img01.jpeg`

## 🚀 Deploy to Emergent (Production)

### Step 1: Test Locally First
1. Make all your edits via Admin Dashboard
2. Preview at: http://localhost:3000/
3. Verify everything looks perfect

### Step 2: Deploy to Emergent

Your app is already running on Emergent! To update:

```bash
# Just save your changes via admin dashboard
# They're automatically deployed!
```

The portfolio is ALREADY LIVE at your Emergent URL.

### Step 3: Password Protection

**Option A: Emergent Built-in (Recommended)**
1. Go to Emergent Dashboard
2. Select your application
3. Settings → Security
4. Enable "Password Protection"
5. Set password
6. Save

**Option B: Admin-Only Protection (Already Active)**
- Admin panel is password protected
- Public can view portfolio
- Only you can edit via /admin/login

### Step 4: Get Your Shareable URL

Your portfolio will be accessible at:
```
https://your-app-name.emergent.sh/
```

Check your Emergent dashboard for exact URL.

### Step 5: Custom Domain (Optional)

1. **Purchase domain** (e.g., yogeshkhaire.com)
2. **In Emergent Dashboard:**
   - Settings → Domains
   - Add Custom Domain
   - Follow DNS setup instructions
3. **Wait 5-60 minutes** for DNS propagation
4. **Done!** Your portfolio at: https://yogeshkhaire.com

## 🛠️ Quick Fixes

### Update an Image Quickly
1. Login to admin
2. Projects tab
3. Click project
4. Paste new URL in image field
5. Save

### Change Text Content
1. Login to admin
2. Find section tab
3. Edit text
4. Save

### Add New Project
Currently you can edit existing 7 projects.
To add more, contact support or edit mock.js directly.

## 📞 Support

**View Logs:**
```bash
# Backend
tail -f /var/log/supervisor/backend.*.log

# Frontend
tail -f /var/log/supervisor/frontend.*.log
```

**Restart Services:**
```bash
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
```

## ✅ Checklist Before Sharing

- [ ] Edited all text content
- [ ] Replaced all images with your PDF screenshots
- [ ] Updated contact information
- [ ] Tested all project links
- [ ] Verified mobile responsive
- [ ] Set password protection (if needed)
- [ ] Got shareable URL from Emergent dashboard
- [ ] Tested the URL works

## 🎉 You're Done!

Your professional UX/UI portfolio is ready to share with:
- Recruiters
- Potential clients
- Your network on LinkedIn
- Anyone you want to impress!

---

**Need Help?** Read `/app/QUICK_START_GUIDE.md` for detailed instructions.
