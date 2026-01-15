# How to Deploy Your FIFA World Cup 2026 Website

## 🚀 Option 1: Vercel (Recommended - Easiest & Free)

**Vercel is made by the creators of Next.js - it's the easiest option!**

### Why Vercel?
- ✅ **100% Free** for personal projects
- ✅ **Zero configuration** - works automatically
- ✅ **Automatic HTTPS** - secure by default
- ✅ **Global CDN** - fast worldwide
- ✅ **Automatic deployments** from Git
- ✅ **Built specifically for Next.js**

### Step-by-Step Deployment:

#### Step 1: Prepare Your Code
1. Make sure all your code is saved
2. Create a `.gitignore` file (already exists) to exclude:
   - `node_modules/`
   - `.env.local` (your EmailJS keys)
   - `.next/` (build files)

#### Step 2: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Sign up for free
3. Verify your email

#### Step 3: Create a GitHub Repository
1. Click the **"+"** icon → **"New repository"**
2. Name it: `fifa-world-cup-2026`
3. Make it **Public** (or Private - both work)
4. **Don't** initialize with README (you already have files)
5. Click **"Create repository"**

#### Step 4: Upload Your Code to GitHub

**Option A: Using GitHub Desktop (Easiest)**
1. Download GitHub Desktop: https://desktop.github.com
2. Install and sign in
3. Click **"File" → "Add Local Repository"**
4. Browse to your project folder: `C:\Users\User\Desktop\FIFA World Cup 26`
5. Click **"Publish repository"**
6. Choose your repository name
7. Click **"Publish Repository"**

**Option B: Using Git Command Line**
Open PowerShell in your project folder and run:

```powershell
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your code
git commit -m "Initial commit - FIFA World Cup 2026 website"

# Add your GitHub repository (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/fifa-world-cup-2026.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Step 5: Deploy to Vercel
1. Go to **https://vercel.com**
2. Click **"Sign Up"** (use "Continue with GitHub")
3. Authorize Vercel to access your GitHub
4. Click **"Add New Project"**
5. Select your repository: `fifa-world-cup-2026`
6. Click **"Import"**

#### Step 6: Configure Environment Variables
1. In the Vercel project settings, go to **"Environment Variables"**
2. Add your EmailJS credentials:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID` = your service ID
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` = your template ID
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` = your public key
3. Click **"Save"**

#### Step 7: Deploy!
1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. ✅ **Your website is live!** You'll get a URL like: `fifa-world-cup-2026.vercel.app`

#### Step 8: Custom Domain (Optional)
1. In Vercel dashboard → **Settings** → **Domains**
2. Add your custom domain (e.g., `fifawc2026.com`)
3. Follow DNS instructions
4. Your site will be live on your custom domain!

---

## 🌐 Option 2: Netlify (Also Very Easy & Free)

### Step 1: Prepare Code (Same as Vercel)
- Push to GitHub (follow Steps 1-4 from Vercel guide)

### Step 2: Deploy to Netlify
1. Go to **https://www.netlify.com**
2. Click **"Sign up"** (use GitHub)
3. Click **"Add new site" → "Import an existing project"**
4. Select your GitHub repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Add environment variables (same as Vercel)
7. Click **"Deploy site"**
8. ✅ Your site is live!

---

## 📦 Option 3: Traditional Hosting (cPanel, etc.)

### For Shared Hosting (cPanel, Hostinger, etc.):

#### Step 1: Build Your Site Locally
```bash
npm run build
```

#### Step 2: Export Static Files (if supported)
```bash
npm run build
```

#### Step 3: Upload Files
1. Upload the `.next` folder and all files to your hosting
2. Make sure `package.json` is included
3. Run `npm install` on server
4. Run `npm start` or configure PM2

**Note**: Most shared hosting doesn't support Node.js well. Consider Vercel or Netlify instead.

---

## 🔧 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] All code is saved
- [ ] `.env.local` is in `.gitignore` (don't commit secrets!)
- [ ] Test the site locally: `npm run dev`
- [ ] Build works: `npm run build`
- [ ] Environment variables are ready (EmailJS credentials)
- [ ] Country flags are in `public/country/` folder
- [ ] All images and assets are in place

---

## 🎯 Recommended: Vercel (Why It's Best)

### Advantages:
1. **Free Forever** - No credit card needed
2. **Automatic Deployments** - Every Git push = new deployment
3. **Preview Deployments** - Test before going live
4. **Zero Configuration** - Just connect GitHub
5. **Fast Global CDN** - Your site loads fast worldwide
6. **HTTPS Included** - Secure by default
7. **Easy Rollbacks** - One-click revert to previous version

### Free Tier Includes:
- ✅ Unlimited personal projects
- ✅ 100GB bandwidth/month
- ✅ Automatic SSL certificates
- ✅ Custom domains
- ✅ Preview deployments

---

## 📝 Quick Start (5 Minutes)

**Fastest way to deploy:**

1. **Push to GitHub** (5 min)
   ```powershell
   git init
   git add .
   git commit -m "FIFA World Cup 2026 website"
   git remote add origin https://github.com/YOUR_USERNAME/fifa-world-cup-2026.git
   git push -u origin main
   ```

2. **Deploy to Vercel** (2 min)
   - Go to vercel.com
   - Sign up with GitHub
   - Import your repository
   - Add environment variables
   - Deploy!

3. **Done!** Your site is live 🎉

---

## 🔐 Security Notes

**Important Before Deploying:**

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Add environment variables in hosting platform** (Vercel/Netlify dashboard)
3. **Use environment variables** for all secrets
4. **Test locally first** before deploying

---

## 🐛 Troubleshooting

### Build Fails?
- Check for TypeScript errors: `npx tsc --noEmit`
- Make sure all dependencies are in `package.json`
- Check console for error messages

### Images Not Loading?
- Verify `public/country/` folder is uploaded
- Check image paths are correct
- Ensure Next.js Image component is used

### EmailJS Not Working?
- Verify environment variables are set in hosting platform
- Check EmailJS dashboard for logs
- Test locally first with `.env.local`

### Site Not Updating?
- Clear browser cache
- Check Vercel/Netlify deployment logs
- Verify new code was pushed to GitHub

---

## 📚 Additional Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **GitHub Guide**: https://guides.github.com

---

## 🎉 That's It!

Your website will be live in minutes. Vercel is the easiest option - just connect GitHub and click deploy!

**Need help?** Check the deployment logs in Vercel/Netlify dashboard for any errors.
