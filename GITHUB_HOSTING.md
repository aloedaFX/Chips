# 🌐 GITHUB HOSTING & DATA STORAGE GUIDE

## 📊 DATA STORAGE EXPLANATION

### Where Your Data Lives

Your **Snack Tracker** stores data **locally on each device** using **browser LocalStorage**. Here's how it works:

---

## 💾 LOCAL STORAGE DETAILS

### What is LocalStorage?
- Built-in browser storage feature
- Stores data as JSON text
- ~5-10MB capacity per domain
- Persists even after browser closes
- **Private to each device/browser**

### Storage Key
```
Key: "snackTrackerData"
Location: Browser's LocalStorage
Data Format: JSON
```

### Data Structure Stored
```javascript
{
  settings: {
    snackName: "Your Snack Name",
    costPrice: 200,
    sellingPrice: 500
  },
  transactions: [
    {
      id: "unique_id",
      customerName: "John Doe",
      quantity: 5,
      revenue: 2500,
      profit: 1500,
      date: "2026-06-28T...",
      status: "paid"
    }
    // ... more transactions
  ],
  debtors: [
    {
      id: "unique_id",
      customerName: "Jane Smith",
      quantity: 3,
      amountOwed: 1500,
      profitExpected: 900,
      dateCreated: "2026-06-28T...",
      status: "owing"
    }
    // ... more debtors
  ]
}
```

---

## 🔍 HOW TO ACCESS YOUR DATA LOCALLY

### View Your Data in Browser

**Step 1: Open Developer Tools**
- Press `F12` (Windows/Linux) or `Cmd+Option+I` (Mac)

**Step 2: Go to Application Tab**
- Click "Application" or "Storage" tab

**Step 3: Find LocalStorage**
- Left sidebar → LocalStorage
- Select your domain/file

**Step 4: View Data**
- Look for key: `snackTrackerData`
- Shows all your sales and debtor data

**Step 5: Copy Data**
- Right-click → Copy
- Can backup to text file

### Example View
```
Key: snackTrackerData
Value: {
  "settings": {
    "snackName": "Puff Puff",
    "costPrice": 200,
    "sellingPrice": 500
  },
  "transactions": [
    {"customerName":"John","quantity":5,"revenue":2500,"profit":1500,"status":"paid","date":"2026-06-28T..."}
  ],
  "debtors": [
    {"customerName":"Jane","quantity":3,"amountOwed":1500,"profitExpected":900,"status":"owing","date":"2026-06-28T..."}
  ]
}
```

---

## 🌍 GITHUB HOSTING SETUP

### Why GitHub Pages?
✅ **Free Forever** - No hosting costs  
✅ **Fast Delivery** - CDN powered  
✅ **HTTPS Included** - Secure by default  
✅ **Easy Updates** - Push code = instant deploy  
✅ **Perfect for PWA** - Static hosting ideal  

---

## 📋 STEP-BY-STEP: DEPLOY TO GITHUB PAGES

### Step 1: Create GitHub Account
```
1. Go to https://github.com/signup
2. Create free account
3. Verify email
4. Done!
```

### Step 2: Create New Repository

**On GitHub Website:**
1. Click "+" icon → "New repository"
2. Repository name: `snack-tracker` (can be anything)
3. Description: "Snack Sales & Debtor Tracker"
4. Make it **Public** (so anyone can use)
5. ✅ Initialize with README
6. Click "Create Repository"

### Step 3: Upload Your Files

**Option A: Upload via Website (Easiest)**
```
1. Go to your GitHub repository
2. Click "Add file" → "Upload files"
3. Drag and drop all files from c:\Users\user\Desktop\TrackKokoro\
4. Include these files:
   - index.html
   - styles.css
   - script.js
   - manifest.json
   - service-worker.js
   - .htaccess (optional)
   - web.config (optional)
5. Click "Commit changes"
```

**Option B: Upload via Git Command (Advanced)**
```bash
# Navigate to your TrackKokoro folder
cd c:\Users\user\Desktop\TrackKokoro

# Initialize git
git init

# Add all files
git add .

# Commit changes
git commit -m "Upload Snack Tracker PWA"

# Add remote (replace USERNAME)
git remote add origin https://github.com/USERNAME/snack-tracker.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

**In Repository Settings:**
1. Go to repository
2. Click "Settings" tab
3. Scroll to "Pages" section (left sidebar)
4. Source: Select `main` branch
5. Folder: Select `/ (root)`
6. Click Save
7. Wait 2-3 minutes

### Step 5: Your App is Live!

**Your app URL:**
```
https://USERNAME.github.io/snack-tracker
```

Replace `USERNAME` with your GitHub username

**Example:**
```
If username is "john123"
URL: https://john123.github.io/snack-tracker
```

---

## 💡 IMPORTANT: DATA & GITHUB

### ✅ What Works
- ✅ App functions fully
- ✅ Data saves locally
- ✅ Offline mode works
- ✅ PWA installable
- ✅ Can use on multiple devices

### ⚠️ Important Notes

**Each Device = Separate Data**
```
Phone 1 → Opens app → Data saved locally (Phone 1 only)
Phone 2 → Opens app → Data saved locally (Phone 2 only)
Laptop → Opens app → Data saved locally (Laptop only)

Each device has SEPARATE data storage!
```

**No Cloud Sync**
- Data NOT synced across devices
- Each device stores independently
- Perfect for personal use
- Need to backup/export for moving devices

---

## 📤 BACKUP & EXPORT YOUR DATA

### Why Backup?
- Protect against data loss
- Transfer data to new device
- Keep monthly records

### How to Export

**Every Week:**
1. Open your app
2. Scroll to "Export Data" section
3. Click "📥 Export to CSV"
4. File downloads: `snack-tracker-2026-06-28.csv`
5. Save it to cloud (OneDrive, Google Drive, Dropbox)

**CSV Contains:**
- All sales records
- All debtor records
- Settings
- Timestamps

**Re-import Later:**
- Open CSV in Excel
- View/analyze data
- Or manually re-enter in app

---

## 🔄 MULTI-DEVICE DATA SYNC

### Problem: Using on Multiple Phones
If you use app on Phone 1, Phone 2, and Laptop:
- **Phone 1:** Has its own sales data
- **Phone 2:** Has its own sales data  
- **Laptop:** Has its own sales data
- **Data NOT shared** between devices

### Solution 1: Manual Export/Import
```
Phone 1 (Main Device):
1. Export CSV weekly
2. Save to cloud (OneDrive, Google Drive)
3. Other devices can view CSV if needed
```

### Solution 2: Use One Main Device
```
Best Practice:
- Pick ONE main phone as your tracker
- Only use that phone for sales
- Backup weekly
- Other devices can view reports only
```

### Solution 3: Database Backend (Advanced)
If you need multi-device sync, add a backend:
1. Create Firebase account (free tier)
2. Connect app to Firebase
3. Data syncs across all devices
4. See DATABASE_SETUP.md for details

---

## 🚀 HOSTING ON GITHUB - QUICK SUMMARY

| Step | Action | Time |
|------|--------|------|
| 1 | Create GitHub account | 5 min |
| 2 | Create repository | 2 min |
| 3 | Upload files | 5 min |
| 4 | Enable Pages | 1 min |
| 5 | Wait for deploy | 2-3 min |
| **Total** | | **15-20 min** |

---

## 🔗 YOUR GITHUB PAGES URLS

### Main App URL
```
https://USERNAME.github.io/snack-tracker/
```

### Direct Access Files
```
https://USERNAME.github.io/snack-tracker/index.html
https://USERNAME.github.io/snack-tracker/styles.css
https://USERNAME.github.io/snack-tracker/script.js
```

### Share with Others
```
Share: https://USERNAME.github.io/snack-tracker/
They can:
- Open in browser
- Use right away
- No installation needed
- Works on their phone too
- Their data stored separately
```

---

## 📱 USING YOUR APP FROM GITHUB

### From Any Device

**Step 1: Visit URL**
```
Open browser
Type: https://USERNAME.github.io/snack-tracker/
```

**Step 2: App Loads**
```
App opens in browser
Ready to use immediately
```

**Step 3: Install as App (Optional)**
```
Android: Tap menu → Install app
iPhone: Share → Add to Home Screen
Desktop: Click install icon

Creates native-like app icon
```

**Step 4: Use & Track Sales**
```
1. Set settings (2 min first time)
2. Add sales/debtors
3. Data saves locally on that device
4. Export weekly to backup
```

---

## 🔐 SECURITY ON GITHUB

### Is Your Data Secure?
✅ **On GitHub:** Code is public, but data is NOT uploaded
✅ **In Browser:** Data stays on your device
✅ **Private:** Only you see your data
✅ **Safe:** No internet requests to any server
✅ **HTTPS:** Connection is encrypted

### Data Protection
- Code public (HTML, CSS, JS)
- **Your sales data private** (only in your browser)
- Each person's data separate
- No personal info shared

---

## 🛠️ UPDATING YOUR APP

### When You Make Changes

**Update Code:**
1. Edit files on your computer
2. Upload to GitHub
3. Changes live in 30 seconds
4. Users see new version immediately

**Update Steps:**

**Via Website:**
1. Go to your GitHub repo
2. Click file you want to edit
3. Click pencil icon (edit)
4. Make changes
5. Commit changes
6. Done!

**Via Command Line:**
```bash
cd c:\Users\user\Desktop\TrackKokoro
git add .
git commit -m "Your message"
git push
```

---

## ✅ GITHUB PAGES DEPLOYMENT CHECKLIST

Before going live:
```
□ GitHub account created
□ Repository created
□ All files uploaded:
  □ index.html
  □ styles.css
  □ script.js
  □ manifest.json
  □ service-worker.js
□ GitHub Pages enabled
□ Pages source set to main branch
□ Waited 2-3 minutes
□ Visited https://USERNAME.github.io/snack-tracker/
□ App loads without errors
□ Can add sales
□ Can view dashboard
□ Can export data
□ Ready for production!
```

---

## 📞 TROUBLESHOOTING

### App Won't Load
```
1. Check URL is correct
2. Check repository is Public
3. Wait 5 minutes (first deploy takes time)
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try in incognito window
6. Check GitHub Pages settings
```

### Page Shows 404
```
1. Check URL spelling
2. Check file paths correct
3. Check index.html exists in repo
4. GitHub Pages may not be configured
5. Try accessing directly: 
   https://USERNAME.github.io/snack-tracker/index.html
```

### Data Not Saving
```
1. LocalStorage not full (5MB limit)
2. Browser blocking storage
3. Incognito mode doesn't save data
4. Try different browser
5. Check browser console for errors (F12)
```

### App Works Local but Not on GitHub
```
1. All file names match exactly (case-sensitive)
2. All relative paths correct
3. .htaccess not needed (GitHub auto-handles)
4. web.config not needed (GitHub auto-handles)
5. Check manifest.json valid JSON
6. Service Worker registered
```

---

## 🎯 NEXT STEPS

### 1. Deploy on GitHub (Today)
```
1. Create GitHub account - 5 minutes
2. Create repository - 2 minutes
3. Upload files - 5 minutes
4. Enable Pages - 1 minute
5. Visit your URL
```

### 2. Setup for Live Use
```
1. Share URL: https://USERNAME.github.io/snack-tracker/
2. Install as app on phone
3. Configure settings
4. Start tracking sales
5. Export data weekly
```

### 3. Manage Your App
```
Weekly:
- Use app daily
- Export data to cloud

Monthly:
- Review reports
- Backup data
- Update app if needed

As Needed:
- Fix bugs
- Add features
- Deploy changes
```

---

## 📊 USING ON MULTIPLE DEVICES

### Recommended Setup

**Option 1: One Main Device (Simplest)**
```
- Phone: Main tracker
- Other phones: View only
- Laptop: Backup & export
- Weekly: Export to cloud
```

**Option 2: Cloud Backup
**
```
- Phone 1: Tracking
- Cloud storage: Backup CSV
- Phone 2 can: Import CSV data
- Manual sync: Share CSVs
```

**Option 3: Advanced - Add Database
**
```
- Firebase/Supabase backend
- Real-time sync all devices
- Always in sync
- More complex setup
- See DATABASE_SETUP.md
```

---

## 🎉 YOU'RE READY!

**Your app is ready to go live on GitHub Pages!**

### Quick Summary
✅ GitHub hosting is **FREE**  
✅ App is **FAST** (served from CDN)  
✅ Data is **PRIVATE** (on each device)  
✅ Fully **FUNCTIONAL** (all features work)  
✅ PWA **INSTALLABLE** (add to home screen)  

---

## 🚀 DEPLOY NOW!

**Follow these 5 steps:**
1. Create GitHub account
2. Create repository  
3. Upload files
4. Enable Pages
5. Share your URL

**In 15 minutes, you'll be live!** 🎉

---

## 📚 RELATED GUIDES

- **QUICKSTART.md** - How to use the app
- **README.md** - Complete documentation
- **DEPLOYMENT.md** - Other hosting options
- **TESTING.md** - Test before going live

---

**GitHub Hosting Guide** | **Version 1.0** | **2026-06-28**

**Questions?** See DEPLOYMENT.md for more hosting options.
