# 📦 DEPLOYMENT GUIDE - Snack Tracker PWA

Complete guide to deploy the Snack Tracker app online.

## 🎯 Deployment Options

### Option 1: Netlify (Recommended - Free & Easy)
### Option 2: Vercel (Free & Fast)
### Option 3: GitHub Pages (Free & Simple)
### Option 4: Traditional Hosting (Shared/VPS)
### Option 5: Self-Hosted (Full Control)

---

## ✅ Option 1: NETLIFY (Recommended)

**Why Netlify?**
- ✓ Free hosting
- ✓ Free SSL/HTTPS
- ✓ Automatic deployments
- ✓ Fast CDN
- ✓ Service Worker support
- ✓ Great for PWAs

### Step 1: Prepare Files
```
Ensure you have all these files:
- index.html
- styles.css
- script.js
- manifest.json
- service-worker.js
- README.md
- .gitignore (optional)
```

### Step 2: Create GitHub Account (if needed)
1. Go to https://github.com/signup
2. Create a free account
3. Verify email

### Step 3: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `snack-tracker`
3. Description: "Snack Sales & Debtor Tracker PWA"
4. Select "Public"
5. Click "Create Repository"

### Step 4: Upload Files to GitHub
```bash
# Navigate to your project folder
cd path/to/TrackKokoro

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Snack Tracker PWA"

# Add remote (replace USERNAME)
git remote add origin https://github.com/USERNAME/snack-tracker.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 5: Deploy to Netlify
1. Go to https://netlify.com
2. Click "Sign up with GitHub"
3. Authorize Netlify
4. Click "New site from Git"
5. Select GitHub
6. Choose `snack-tracker` repository
7. Build settings:
   - Base directory: (leave empty)
   - Build command: (leave empty)
   - Publish directory: `.`
8. Click "Deploy site"

### Step 6: Custom Domain (Optional)
1. In Netlify dashboard, go to Domain settings
2. Add custom domain
3. Follow DNS instructions
4. Verify domain

**Your app is live!** 🎉

Example URL: `https://your-domain.netlify.app`

---

## ✅ Option 2: VERCEL (Very Easy)

**Why Vercel?**
- ✓ Super fast
- ✓ Free tier
- ✓ Auto-deploys
- ✓ Great performance

### Step-by-Step
1. Go to https://vercel.com
2. Click "Sign Up"
3. Sign up with GitHub
4. Click "Import Project"
5. Enter GitHub repo URL: `https://github.com/USERNAME/snack-tracker`
6. Configure project:
   - Framework: "Other"
   - Root Directory: `.`
7. Click "Deploy"
8. Get your public URL instantly

**Your app is live!** 🎉

Example URL: `https://snack-tracker.vercel.app`

---

## ✅ Option 3: GITHUB PAGES (Simplest)

**Why GitHub Pages?**
- ✓ Built-in to GitHub
- ✓ Free HTTPS
- ✓ Very simple
- ✓ Good for static sites

### Step-by-Step
1. Create GitHub repo (see Option 1)
2. Push files to GitHub
3. Go to repository Settings
4. Scroll to "Pages" section
5. Source: Select "main" branch
6. Save
7. Wait 2-3 minutes
8. Your site will be available at: `https://USERNAME.github.io/snack-tracker`

---

## ✅ Option 4: TRADITIONAL HOSTING

**Hosting Providers:**
- GoDaddy
- Bluehost
- SiteGround
- DreamHost
- HostGator

### Step-by-Step
1. Purchase hosting plan
2. Get FTP credentials
3. Use FileZilla or hosting control panel
4. Upload all files to `public_html` folder
5. Files should be in root:
   ```
   public_html/
   ├── index.html
   ├── styles.css
   ├── script.js
   ├── manifest.json
   ├── service-worker.js
   ├── .htaccess (if Apache)
   └── web.config (if IIS)
   ```
6. Enable HTTPS (usually free via Let's Encrypt)
7. Your site is live!

### Important Files for Hosting

**If Apache Server:**
- Copy `.htaccess` to root directory
- Contains: CORS headers, cache rules, rewrites

**If IIS Server:**
- Copy `web.config` to root directory
- Contains: MIME types, headers, rewrites

**If Nginx:**
Create `nginx.conf`:
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    # SSL configuration
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    # GZIP compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;

    # Static files cache
    location ~* \.(js|css|svg|woff|woff2|ttf|eot)$ {
        expires 7d;
        add_header Cache-Control "public, immutable";
    }

    # Service Worker
    location /service-worker.js {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        add_header Service-Worker-Allowed "/";
    }

    # HTML files
    location ~* \.html?$ {
        add_header Cache-Control "max-age=3600";
    }

    # Manifest
    location /manifest.json {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        add_header Content-Type "application/manifest+json";
    }

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 🔧 DEPLOYMENT CHECKLIST

Before deploying, verify:

- [ ] All files included:
  - [ ] index.html
  - [ ] styles.css
  - [ ] script.js
  - [ ] manifest.json
  - [ ] service-worker.js
  - [ ] README.md
  - [ ] .htaccess (for Apache)
  - [ ] web.config (for IIS)

- [ ] HTTPS enabled
- [ ] Service Worker caching:
  - [ ] Cache-Control headers correct
  - [ ] Service-Worker-Allowed header set
  - [ ] CORS headers configured

- [ ] MIME types correct:
  - [ ] .json → application/manifest+json
  - [ ] .js → application/javascript
  - [ ] .css → text/css
  - [ ] .svg → image/svg+xml
  - [ ] .woff → application/font-woff
  - [ ] .woff2 → application/font-woff2

- [ ] Security headers:
  - [ ] X-Frame-Options set
  - [ ] X-Content-Type-Options set
  - [ ] CSP policy configured

- [ ] Caching configured:
  - [ ] Static files: 7 days
  - [ ] HTML files: 1 day
  - [ ] Manifest/SW: no-cache

- [ ] SPA routing configured (all routes → index.html)

---

## 📊 PERFORMANCE OPTIMIZATION

After deployment, optimize performance:

1. **Enable GZIP Compression**
   - Reduces file size by 60-80%
   - Usually automatic on hosting

2. **Configure Caching**
   - Set long cache times for assets
   - Short cache for HTML

3. **Use CDN**
   - Faster delivery worldwide
   - Netlify/Vercel includes CDN

4. **Minimize files** (optional):
   ```bash
   # Minify CSS
   minify styles.css > styles.min.css
   
   # Minify JS
   minify script.js > script.min.js
   ```

5. **Test Performance**
   - https://pagespeed.web.dev/
   - https://www.webpagetest.org/
   - Check for 90+ scores

---

## 🔐 SECURITY CHECKLIST

After deployment:

- [ ] HTTPS enabled
- [ ] Security headers set
- [ ] CORS configured properly
- [ ] No sensitive data in code
- [ ] Service Worker caching correct
- [ ] Rate limiting configured (optional)

---

## 📱 VERIFY PWA FEATURES

After deployment, test PWA features:

1. **Open in Chrome DevTools**
   - F12 → Application tab

2. **Check Manifest**
   - Should load without errors
   - Icons display correctly

3. **Check Service Worker**
   - Should show "activated and running"
   - Clear storage → refresh → should still work
   - Go offline → app still works

4. **Install App**
   - Click install button
   - Add to home screen
   - Works as standalone app

---

## 🚀 CUSTOM DOMAIN

Setup your own domain:

### 1. Buy Domain
- Go.com, Godaddy, Namecheap, etc.
- Cost: $10-15/year

### 2. Point to Hosting
If using Netlify/Vercel:
- Get their nameservers
- Update at domain registrar
- Wait 24-48 hours for propagation

If using traditional hosting:
- Get hosting IP address
- Point domain A record to IP
- Wait 24 hours

### 3. Get SSL Certificate
- Netlify/Vercel: Automatic free HTTPS
- Traditional hosting: Use Let's Encrypt (free)
- Usually 5 minutes setup

---

## 📈 ANALYTICS (Optional)

Add usage tracking:

### Google Analytics (Free)
1. Create GA account
2. Get tracking ID
3. Add to HTML:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## ✅ DEPLOYMENT SUCCESS

Once deployed:

1. **Share your URL**
   - Send to friends
   - Users can install PWA
   - All data stored locally

2. **Monitor Performance**
   - Check PageSpeed Insights
   - Monitor error rates
   - Get user feedback

3. **Keep Updated**
   - Push new versions regularly
   - Service Worker auto-updates
   - No user action needed

---

## 🆘 TROUBLESHOOTING

### Service Worker Not Working
- Check Cache-Control headers
- Verify manifest mime type
- Clear browser cache
- Check console for errors

### CORS Errors
- Verify headers configured
- Check .htaccess or web.config
- Restart server

### Offline Not Working
- Check Service Worker registration
- Verify manifest.json served correctly
- Test in incognito window

### Install Not Working
- Ensure HTTPS enabled
- Check manifest.json valid
- Use supported browser
- Wait 24 hours for cache update

---

## 📞 SUPPORT

Need help?
- Netlify docs: https://docs.netlify.com
- Vercel docs: https://vercel.com/docs
- GitHub Pages: https://pages.github.com
- MDN Web Docs: https://developer.mozilla.org

---

**Your app is ready to go live!** 🚀

**Version 1.0** | Last Updated: 2026-06-28
