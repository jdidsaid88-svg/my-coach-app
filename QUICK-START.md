# Quick Start Guide: My Coach PWA

## 5-Minute Path to a Working App

### Step 1: Test Locally (30 seconds)
Open your browser and navigate to:
```
file:///C:/Users/Jdids/OneDrive/Desktop/llmpi/coach-app/index.html
```

### Step 2: Create GitHub Account (2 minutes)
1. Go to github.com
2. Sign up (free)

### Step 3: Deploy to GitHub Pages (2 minutes)
1. Create new repository: `my-coach-app`
2. Upload all files from the `coach-app` folder:
   - index.html, app.js, phase2.js, phase3.js, phase4.js, sw.js, manifest.json, styles.css
   - icons/icon-128.png, icon-192.png, icon-512.png
3. Go to Settings → Pages → Deploy from branch: `main`
4. Wait 2-5 minutes

### Step 4: Find Your URL
It will be: `https://yourusername.github.io/my-coach-app/`

### Step 5: Install on iPhone (1 minute)
1. Open the URL in Safari
2. Tap Share button
3. Tap "Add to Home Screen"
4. The app is now installed!

---

## What You Get

✅ Installable Progressive Web App  
✅ Works offline after first load  
✅ All data stays on your device  
✅ MMA + Lifting workout planner  
✅ Mandatory daily to-do list  
✅ Weight tracking with trend analysis  
✅ Streak counter and milestones  
✅ No subscriptions, no data collection  

---

## Files Structure

```
coach-app/
├── index.html          # Main app (PWA-enabled)
├── app.js              # Core logic
├── phase2.js           # Workouts & weekly planning
├── phase3.js           # Mandatory daily to-do
├── phase4.js           # Visual enhancements
├── sw.js               # Service Worker (offline)
├── manifest.json       # PWA manifest
├── styles.css          # Mobile styling
├── icons/              # App icons
│   ├── icon-128.png
│   ├── icon-192.png
│   └── icon-512.png
├── README.md           # Full documentation
├── PUBLISHING-GUIDE.md # Step-by-step publishing
└── QUICK-START.md      # This file
```

---

## Questions?

**Q: Can I share this with my gym?**  
A: Yes! Just share the URL.

**Q: Will I lose my data if I clear my browser?**  
A: Yes, data is localStorage. Consider keeping a note backup.

**Q: Can I add custom workouts?**  
A: Yes! Use the "Add Custom Task" button in daily view.

**Q: How do I reset my progress?**  
A: Clear browser data or open in incognito mode.

---

## Need More?

See `PUBLISHING-GUIDE.md` for:
- Alternative publishing methods
- Adding a custom domain
- Analytics setup
- Advanced iOS troubleshooting