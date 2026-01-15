# Step-by-Step Deployment Guide - EXACT Instructions

Follow these steps EXACTLY as written.

---

## PART 1: Install Git (If You Don't Have It)

### Step 1.1: Check if Git is Installed
1. Open **PowerShell** (Press Windows key, type "PowerShell", press Enter)
2. Type this command and press Enter:
   ```
   git --version
   ```
3. **If you see a version number** (like "git version 2.x.x"): ✅ Git is installed - Skip to PART 2
4. **If you see an error**: Git is NOT installed - Continue to Step 1.2

### Step 1.2: Download Git
1. Open your web browser
2. Go to: **https://git-scm.com/download/win**
3. Click the big download button
4. Wait for download to finish
5. Open the downloaded file (`Git-2.x.x-64-bit.exe`)
6. Click "Next" through all the installation windows (use default settings)
7. Click "Install"
8. Wait for installation to complete
9. Click "Finish"

### Step 1.3: Verify Git Installation
1. Close PowerShell if it's open
2. Open **PowerShell** again (Windows key → type "PowerShell" → Enter)
3. Type: `git --version`
4. You should see: `git version 2.x.x` (or similar)
5. ✅ Git is ready!

---

## PART 2: Create GitHub Account and Repository

### Step 2.1: Create GitHub Account
1. Open your web browser
2. Go to: **https://github.com**
3. Click the **"Sign up"** button (top right)
4. Fill in:
   - Username: `your-username` (choose something unique)
   - Email: `your-email@example.com`
   - Password: (create a strong password)
5. Solve the puzzle (verify you're human)
6. Click **"Create account"**
7. Verify your email (check your inbox for GitHub email)
8. Click the verification link in the email

### Step 2.2: Create New Repository
1. You should be logged into GitHub
2. Look at the top right corner - click the **"+"** icon
3. Click **"New repository"**
4. Fill in the form:
   - **Repository name**: `fifa-world-cup-2026` (exactly like this, no spaces)
   - **Description**: (optional) "FIFA World Cup 2026 Ticket Sales Website"
   - **Visibility**: Select **"Public"** (or Private - both work)
   - **DON'T CHECK** "Add a README file" (we already have files)
   - **DON'T CHECK** "Add .gitignore" (we already have one)
   - **DON'T CHECK** "Choose a license"
5. Click the green **"Create repository"** button

### Step 2.3: Copy Repository URL
1. After creating repository, you'll see a page with instructions
2. Look for a section that says **"Quick setup"**
3. You'll see a URL like: `https://github.com/YOUR_USERNAME/fifa-world-cup-2026.git`
4. **Copy this entire URL** (click the copy button next to it)
5. Save it somewhere - you'll need it in the next step

---

## PART 3: Upload Your Code to GitHub

### Step 3.1: Open PowerShell in Your Project Folder
1. Press **Windows key + R**
2. Type: `powershell`
3. Press Enter
4. In PowerShell, type this EXACT command (change the path to your actual folder):
   ```
   cd "C:\Users\User\Desktop\FIFA World Cup 26"
   ```
5. Press Enter
6. You should see: `PS C:\Users\User\Desktop\FIFA World Cup 26>`

### Step 3.2: Initialize Git
1. Type this command and press Enter:
   ```
   git init
   ```
2. You should see: `Initialized empty Git repository in ...`

### Step 3.3: Add All Files to Git
1. Type this command and press Enter:
   ```
   git add .
   ```
2. You should see nothing (that's normal - it means files were added)

### Step 3.4: Create First Commit
1. Type this command and press Enter:
   ```
   git commit -m "Initial commit - FIFA World Cup 2026 website"
   ```
2. You might see a message about configuring name/email first
3. If you see that, run these two commands first:
   ```
   git config --global user.name "Your Name"
   git config --global user.email "your-email@example.com"
   ```
4. Then run the commit command again:
   ```
   git commit -m "Initial commit - FIFA World Cup 2026 website"
   ```
5. You should see: `[main (or master) XXXXXXX] Initial commit...`

### Step 3.5: Connect to GitHub
1. Type this command, but **REPLACE** `YOUR_USERNAME` with your actual GitHub username:
   ```
   git remote add origin https://github.com/YOUR_USERNAME/fifa-world-cup-2026.git
   ```
   **Example**: If your username is `johnsmith`, it would be:
   ```
   git remote add origin https://github.com/johnsmith/fifa-world-cup-2026.git
   ```
2. Press Enter
3. You should see nothing (that's good!)

### Step 3.6: Rename Branch to Main
1. Type this command and press Enter:
   ```
   git branch -M main
   ```
2. You should see nothing (that's good!)

### Step 3.7: Push Code to GitHub
1. Type this command and press Enter:
   ```
   git push -u origin main
   ```
2. **First time**: GitHub will ask you to sign in
   - A browser window will open
   - Sign in to GitHub
   - Authorize Git to use GitHub
   - Return to PowerShell
3. Wait for upload to complete (might take 1-2 minutes)
4. You should see: `Enumerating objects... Writing objects... done`
5. ✅ Your code is now on GitHub!

### Step 3.8: Verify Upload
1. Go back to your browser
2. Go to: `https://github.com/YOUR_USERNAME/fifa-world-cup-2026`
3. You should see all your files (components, app, data, etc.)
4. ✅ Confirmed!

---

## PART 4: Deploy to Vercel (Make Website Live)

### Step 4.1: Go to Vercel
1. Open your web browser
2. Go to: **https://vercel.com**
3. Click the **"Sign Up"** button (top right)

### Step 4.2: Sign Up with GitHub
1. Click **"Continue with GitHub"**
2. GitHub will ask: "Authorize Vercel?"
3. Click **"Authorize Vercel"**
4. Vercel might ask for additional permissions - click **"Authorize"**
5. You're now logged into Vercel!

### Step 4.3: Create New Project
1. On Vercel dashboard, click **"Add New..."** button (or "New Project")
2. You'll see a list of your GitHub repositories
3. Find **"fifa-world-cup-2026"** in the list
4. Click **"Import"** button next to it

### Step 4.4: Configure Project
1. You'll see a "Configure Project" page
2. **Project Name**: Leave as is (or change if you want)
3. **Framework Preset**: Should auto-detect "Next.js" - leave it
4. **Root Directory**: Leave as `./` (default)
5. **Build Command**: Should be `npm run build` - leave it
6. **Output Directory**: Leave as `.next` - leave it
7. **Install Command**: Should be `npm install` - leave it

### Step 4.5: Add Environment Variables
**This is IMPORTANT for EmailJS to work!**

1. Scroll down to **"Environment Variables"** section
2. Click **"Add"** button

**Add Variable 1:**
- **Key**: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- **Value**: (paste your EmailJS Service ID here)
- Click **"Add"**

**Add Variable 2:**
- Click **"Add"** again
- **Key**: `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- **Value**: (paste your EmailJS Template ID here)
- Click **"Add"**

**Add Variable 3:**
- Click **"Add"** again
- **Key**: `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- **Value**: (paste your EmailJS Public Key here)
- Click **"Add"**

**Where to find EmailJS credentials:**
- Service ID: EmailJS Dashboard → Email Services → Copy Service ID
- Template ID: EmailJS Dashboard → Email Templates → Copy Template ID
- Public Key: EmailJS Dashboard → Account → General → API Keys → Copy Public Key

### Step 4.6: Deploy!
1. Scroll to bottom of the page
2. Click the big **"Deploy"** button
3. Wait 2-3 minutes (you'll see build progress)
4. When it says **"Building..."** - that's normal, just wait
5. When it says **"Ready"** - ✅ Your website is LIVE!

### Step 4.7: Get Your Website URL
1. After deployment completes, you'll see a page saying "Congratulations!"
2. You'll see a URL like: `https://fifa-world-cup-2026-abc123.vercel.app`
3. **Click on that URL** - your website should open!
4. ✅ **Your website is now live on the internet!**

---

## PART 5: Test Your Live Website

### Step 5.1: Test Basic Functionality
1. Open your website URL in browser
2. Check if homepage loads
3. Check if matches are showing
4. Check if packages are showing
5. Try clicking on a match

### Step 5.2: Test Payment Flow
1. Click on a match
2. Try to purchase a ticket
3. Fill in the form
4. Complete the payment process
5. Check if email confirmation appears

### Step 5.3: Check EmailJS (If Configured)
1. Complete a test purchase
2. Check your EmailJS dashboard → Logs
3. You should see the email was sent
4. Check the recipient's inbox (the email you entered)

---

## PART 6: Making Updates to Your Website

After you deploy, when you want to update your website:

### Step 6.1: Make Changes
1. Edit your files on your computer
2. Save all changes

### Step 6.2: Push Updates to GitHub
1. Open PowerShell in your project folder
2. Run these commands:
   ```
   git add .
   git commit -m "Updated website"
   git push
   ```

### Step 6.3: Vercel Auto-Deploys
1. Vercel automatically detects the update
2. It rebuilds your website (2-3 minutes)
3. Your live site is automatically updated!
4. ✅ No manual deploy needed!

---

## TROUBLESHOOTING

### Problem: "git: command not found"
**Solution**: Git is not installed. Go back to PART 1 and install Git.

### Problem: "fatal: not a git repository"
**Solution**: You're not in the right folder. Make sure you're in:
```
cd "C:\Users\User\Desktop\FIFA World Cup 26"
```

### Problem: "Failed to push to GitHub"
**Solution**: 
- Make sure you're signed into GitHub
- Check your repository URL is correct
- Try: `git push -u origin main --force` (only if needed)

### Problem: "Build failed" on Vercel
**Solution**:
- Check Vercel deployment logs (click on failed deployment)
- Look for error messages
- Common issues:
  - Missing environment variables
  - TypeScript errors
  - Missing dependencies

### Problem: Website shows but images don't load
**Solution**:
- Make sure `public/country/` folder exists in your GitHub repo
- Check that flag images are committed to Git
- Verify image paths in code

### Problem: EmailJS not working on live site
**Solution**:
- Check environment variables are set in Vercel dashboard
- Verify all 3 variables are added
- Make sure variable names are EXACT (case-sensitive)
- Restart deployment after adding variables

---

## QUICK COMMAND REFERENCE

**In PowerShell, run these commands in order:**

```powershell
# Step 1: Go to your project folder
cd "C:\Users\User\Desktop\FIFA World Cup 26"

# Step 2: Initialize Git (only first time)
git init

# Step 3: Configure Git (only first time)
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

# Step 4: Add all files
git add .

# Step 5: Commit
git commit -m "Initial commit"

# Step 6: Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/fifa-world-cup-2026.git

# Step 7: Push to GitHub
git branch -M main
git push -u origin main
```

**For future updates:**
```powershell
git add .
git commit -m "Description of changes"
git push
```

---

## SUCCESS CHECKLIST

After completing all steps, you should have:

- ✅ Code uploaded to GitHub
- ✅ Website deployed on Vercel
- ✅ Live URL working (like: your-site.vercel.app)
- ✅ All pages loading correctly
- ✅ Environment variables configured
- ✅ EmailJS working (if configured)

---

## THAT'S IT!

Your website is now live on the internet! 🎉

**Your website URL will be something like:**
`https://fifa-world-cup-2026-abc123.vercel.app`

**To share your website:** Just send people that URL!

**Need help?** Check Vercel deployment logs or GitHub repository for any errors.
