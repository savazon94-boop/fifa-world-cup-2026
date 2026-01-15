# 🚀 Quick Deploy Guide (5 Minutes)

## Simplest Method: Vercel + GitHub

### Step 1: Push to GitHub (2 minutes)

**If you don't have Git installed:**
1. Download Git: https://git-scm.com/download/win
2. Install it (use default settings)

**Then run these commands in PowerShell:**

```powershell
# Navigate to your project
cd "C:\Users\User\Desktop\FIFA World Cup 26"

# Initialize Git
git init

# Add all files
git add .

# Create first commit
git commit -m "FIFA World Cup 2026 website"

# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/fifa-world-cup-2026.git
git branch -M main
git push -u origin main
```

**Don't have a GitHub account?**
1. Go to https://github.com
2. Sign up (free)
3. Create new repository: `fifa-world-cup-2026`
4. Copy the repository URL
5. Use it in the `git remote add origin` command above

### Step 2: Deploy to Vercel (3 minutes)

1. **Go to**: https://vercel.com
2. **Click**: "Sign Up" → "Continue with GitHub"
3. **Authorize** Vercel to access GitHub
4. **Click**: "Add New Project"
5. **Select**: Your `fifa-world-cup-2026` repository
6. **Click**: "Import"

**Add Environment Variables:**
- Click "Environment Variables"
- Add these 3 variables:
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID` = (your EmailJS service ID)
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` = (your EmailJS template ID)
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` = (your EmailJS public key)

7. **Click**: "Deploy"
8. **Wait**: 2-3 minutes
9. **Done!** Your site is live at: `https://fifa-world-cup-2026.vercel.app`

---

## That's It! 🎉

Your website is now live on the internet. Every time you push code to GitHub, Vercel automatically updates your live site.

**Need a custom domain?**
- In Vercel dashboard → Settings → Domains
- Add your domain and follow DNS instructions
