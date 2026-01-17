# 🔥 Firebase Setup Guide - Cloud Data Storage

This guide will help you set up Firebase Firestore so your admin panel data (orders and visitors) is saved in the cloud and accessible from any device.

## Why Firebase?
- ✅ **Cloud Storage** - Access your admin panel from any device
- ✅ **Real-time Sync** - Data updates instantly across all devices
- ✅ **Free Tier** - Generous free quota (50K reads, 20K writes per day)
- ✅ **Easy Setup** - No backend server needed
- ✅ **Automatic Backup** - Data is safely stored in Google Cloud

---

## Step 1: Create Firebase Project (5 minutes)

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Click **"Add project"** or **"Create a project"**

2. **Enter Project Details**
   - **Project name**: `fifa-world-cup-2026` (or any name you prefer)
   - Click **"Continue"**
   - **Disable** Google Analytics (optional, you can enable later)
   - Click **"Create project"**

3. **Wait for project creation** (30 seconds)
   - Click **"Continue"** when ready

---

## Step 2: Enable Firestore Database (2 minutes)

1. **In Firebase Console**, click **"Firestore Database"** in the left menu
2. Click **"Create database"**
3. **Choose mode**: Select **"Start in production mode"** (we'll set rules later)
4. **Choose location**: Select the closest region (e.g., `us-central` for USA)
5. Click **"Enable"**

---

## Step 3: Set Firestore Security Rules (2 minutes)

1. **In Firestore Database**, click the **"Rules"** tab
2. **Replace the rules** with this code:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to orders collection
    match /orders/{document=**} {
      allow read, write: if true;
    }
    
    // Allow read/write access to visitors collection
    match /visitors/{document=**} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ Note**: These rules allow public read/write. For production, you should add authentication. But for now, this will work for your admin panel.

3. Click **"Publish"**

---

## Step 4: Get Firebase Configuration (3 minutes)

1. **In Firebase Console**, click the **⚙️ Settings icon** (gear) next to "Project Overview"
2. Click **"Project settings"**
3. **Scroll down** to "Your apps" section
4. Click the **Web icon** (`</>`) to add a web app
5. **Register app**:
   - **App nickname**: `FIFA WC 2026 Website` (optional)
   - **Check** "Also set up Firebase Hosting" (optional)
   - Click **"Register app"**

6. **Copy the Firebase configuration**
   - You'll see a code block like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123"
   };
   ```
   - **Keep this page open** - you'll need these values!

---

## Step 5: Add Environment Variables to Your Project (2 minutes)

1. **In your project folder**, open `.env.local` file (create it if it doesn't exist)

2. **Add these Firebase environment variables**:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# Your existing EmailJS variables (keep these!)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

3. **Replace the values** with your actual Firebase config values from Step 4

**Example**:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=fifa-wc-2026.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=fifa-wc-2026
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=fifa-wc-2026.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abc123def456
```

---

## Step 6: Test Locally (1 minute)

1. **Restart your dev server** (if running):
   ```bash
   # Stop the current server (Ctrl+C)
   # Then restart:
   npm run dev
   ```

2. **Test the admin panel**:
   - Go to `http://localhost:3000/admin/login`
   - Login with password: `FifaIsMoney058`
   - Check if orders are loading (should work even if empty)

3. **Test visitor tracking**:
   - Go to `http://localhost:3000`
   - Check the admin panel - visitor count should update

---

## Step 7: Deploy to Vercel with Firebase Config (3 minutes)

**Important**: You need to add Firebase environment variables to Vercel!

1. **Go to Vercel Dashboard**: https://vercel.com/dashboard
2. **Select your project**: `fifa-world-cup-2026`
3. **Go to Settings** → **Environment Variables**
4. **Add these 6 Firebase variables**:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | (your API key) |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | (your auth domain) |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | (your project ID) |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | (your storage bucket) |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | (your sender ID) |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | (your app ID) |

5. **For each variable**:
   - Click **"Add New"**
   - Enter the **Name** and **Value**
   - Select **"Production"**, **"Preview"**, and **"Development"**
   - Click **"Save"**

6. **Redeploy your site**:
   - Go to **Deployments** tab
   - Click the **"..."** menu on the latest deployment
   - Click **"Redeploy"**

---

## ✅ You're Done!

Now your admin panel data will be:
- ✅ **Saved in the cloud** (Firebase Firestore)
- ✅ **Accessible from any device** (phone, tablet, computer)
- ✅ **Synced in real-time** across all devices
- ✅ **Automatically backed up** by Google Cloud

---

## 🔍 Verify It's Working

1. **On Device 1** (e.g., your computer):
   - Login to admin panel
   - Accept/decline an order

2. **On Device 2** (e.g., your phone):
   - Open admin panel on your phone
   - **You should see the same orders and changes!**

---

## 🛠️ Troubleshooting

### "Firebase not initialized" error
- **Check**: Are all environment variables set correctly?
- **Solution**: Make sure `.env.local` has all 6 Firebase variables

### Data not syncing
- **Check**: Is Firestore database enabled?
- **Check**: Are Firestore rules published?
- **Solution**: Go to Firebase Console → Firestore Database → Verify database is active

### "Permission denied" error
- **Check**: Are Firestore security rules correct?
- **Solution**: Go to Firestore → Rules tab → Make sure rules are published

### Still using localStorage?
- The code has a **fallback to localStorage** if Firebase isn't configured
- This means the app will work even without Firebase, but data won't sync across devices
- To use cloud storage, make sure Firebase is properly configured

---

## 📊 Firebase Free Tier Limits

- **50,000 reads per day** (reading orders/visitors)
- **20,000 writes per day** (saving orders/tracking visitors)
- **20 GB storage** (more than enough for orders and visitor data)

**For most use cases, the free tier is more than enough!**

---

## 🎉 Enjoy Cloud-Synced Admin Panel!

Your admin panel is now powered by Firebase and will work seamlessly across all your devices!
