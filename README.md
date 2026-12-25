# My Coach - Fat Loss App

A simple, mobile-friendly web app to help you lose fat safely and steadily. No doctor visits needed!

## What This App Does

- **Setup Screen:** Get your personalized fat loss plan based on your stats
- **Daily Screen:** Track your progress with a simple to-do list
- **Workouts:** Weekly plans for strength and cardio (coming soon)
- **Progress:** Streaks, charts, and weekly check-ins (coming soon)

## How to Run This App

### On Your Computer (Windows, Mac, Linux):
1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Navigate to the `index.html` file inside the `coach-app` folder:
   - **Option A:** Right-click on `index.html` → "Open with" → Choose your browser
   - **Option B:** In Chrome/Firefox: Go to `file:///C:/Users/Jdids/OneDrive/Desktop/llmpi/coach-app/index.html` (adjust path as needed)
3. That's it! The app runs directly in your browser.

### On Your Phone/Tablet:
1. Copy the entire `coach-app` folder to your phone's storage or cloud drive
2. Open the `index.html` file with your phone's web browser
3. On iOS: Use the Files app → tap the HTML file → Share → Open in Safari
4. On Android: Use a file manager → tap the HTML file → open in Chrome

## Important Notes

✅ **All data stays on your device** - Nothing is stored online
✅ **Works offline** once loaded
✅ **Auto-saves** your progress
✅ **Safe approach** - Never crash diets or very low calories

## App Features

### Setup Screen Questions:
- Age, Height, Weight
- Goal (Lose Fat / Maintain / Gain Lean Muscle)
- Activity Level
- **MMA Training Days Per Week**
- Additional Workout Days (for lifting when not doing MMA)
- Equipment Available (None / Minimal / Full Gym)
- Injuries / Food Restrictions

### Daily Screen Features:
- **MANDATORY Daily To-Do List** - These tasks MUST be completed every day:
  - **Workout (MMA or Lifting)** - Your specific training session for the day
  - **Steps (8000+)** - Daily movement goal
  - **Water (8+ glasses)** - Stay hydrated
  - **Protein (2-3 servings)** - Hit your protein targets
  - **Vegetables (5+ servings)** - Essential micronutrients
  - **Sleep (7-8 hours)** - Critical for recovery
  - **Daily reflection note** - Quick journal entry
- Visual "REQUIRED" flags on every mandatory task
- Complete all tasks to unlock positive reinforcement messages
- **Weekly Workout Plan** with automatic MMA vs. Lifting scheduling
- **MMA Training Sessions** with specific drills (warm-up, pad work, sparring, conditioning)
- **Lifting Sessions** based on your equipment level
- **Rest Day Guidance** with recovery tips
- Streak counter showing your consecutive workout days 🔥
- Workout completion tracking (Mark Done button)
- Encouragement messages (no guilt or shame!)

### Progress Features:
- **Weekly Check-in** with weight and waist logging
- Trend analysis for your progress
- Plan adjustment suggestions based on completion rate
- Streak rewards and motivation

## How Data Works

This app uses your browser's **localStorage** - a safe place to save data on your device. Your information:
- Is stored ONLY on your device
- Is never sent to the internet
- Is deleted when you clear your browser data
- Works across all modern browsers

## Privacy

This is a personal health app. **We do not collect or transmit any personal data.** All calculations are done locally in your browser.

## Safety First

- Minimum calorie target is 1200 calories/day (never goes below)
- Focus on slow, steady progress (~0.5kg per week)
- No crash diets or extreme restrictions
- You can always adjust your plan anytime

## Troubleshooting

**Q: The app doesn't work when I open it**
A: Make sure you're opening the file through a browser, not double-clicking to edit. Try Chrome or Firefox.

**Q: I lost my data**
A: Data is safe until you clear your browser cache. To keep it longer, you can export it (coming soon).

**Q: The layout looks weird on my phone**
A: Make sure you're using a modern browser (Chrome, Firefox, Edge, or Safari). Some very old browsers may not support all features.

## ✅ Phase 4 Complete: PWA Ready!

### 📱 **Installable Progressive Web App**
- ✅ **Works on iPhone Home Screen** - Add to Home Screen from Safari
- ✅ **Offline Support** - Caches all files via Service Worker
- ✅ **App Icons** - 128px, 192px, 512px icons included
- ✅ **No App Store Required** - Works directly from browser
- ✅ **All data stays on your device**

### What Was Added:
- **Weight Trend Tracking** - See if you're gaining, losing, or maintaining
- **Animated Streak Counter** - Visual feedback when you complete tasks
- **Completion Bar Chart** - Visual progress for the week
- **Milestone Recognition** - Celebration messages at 1-day, 3-day, 7-day marks
- **Smart Coach Messages** - Adaptive encouragement based on your progress
- **Mobile-First Styling** - Perfect mobile experience with color-coded tasks

### **PWA Files Created:**
- `manifest.json` - App installation metadata
- `sw.js` - Service Worker for offline caching
- `icons/` - App icons for installation

### **To Publish (Free on GitHub Pages):**
See `PUBLISHING-GUIDE.md` for step-by-step instructions to deploy with HTTPS!

---
*Built with simple HTML, CSS, and JavaScript - so it runs everywhere*
*Now live as an installable PWA! 🎉*