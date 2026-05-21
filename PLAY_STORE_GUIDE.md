# Google Play Store Publication Guide

## App Information

**App Name:** free basic period tracker: no ads  
**Package Name:** com.knoppninchen.period  
**Version Code:** 1  
**Version Name:** 1.0.0  
**Target SDK:** 34  
**Min SDK:** 26 (Android 8.0+)  
**Category:** Health & Fitness  
**Content Rating:** Everyone  

## What's Ready

✅ **Privacy Policy** - Hosted at https://raw.githubusercontent.com/knoppninchen/app-policies/main/free-period-app-privacy.md  
✅ **App Icon** - 1024×1024 rounded square (pink #E91E63)  
✅ **Adaptive Icon** - Foreground and background configured  
✅ **Feature Graphic** - 1024×500 PNG for Play Store listing  
✅ **Screenshots** - Mobile screenshots at 375×812 (3-5 recommended)  
✅ **Sample Data** - App pre-filled with 3 cycles showing:
   - Calendar with colored period days (pink) and ovulation days (purple)
   - 28-day average cycle length
   - Prediction showing "24 days until next period"
   - Working statistics and trend charts

## Pre-Submission Checklist

### 1. Build Production APK/AAB

```bash
# Using EAS Build (recommended)
npm install -g eas-cli
eas build --platform android --release

# Or locally with Expo
npx expo run:android --release
```

### 2. Test APK on Device

- Install on Android device (physically or emulator)
- Verify:
  - App launches without crashes
  - Calendar displays with colored cycle days
  - Prediction shows "24 days until next period"
  - All 4 tabs work (Periode, Statistik, Info, Einstellungen)
  - Buttons respond (Start Bleeding, End Bleeding, Ovulation, Pregnant)
  - Export/Import functionality works
  - Theme toggle works (Pink/Blue)
  - Multiple languages display correctly

### 3. Register Google Play Developer Account

- Go to https://play.google.com/console
- Pay $25 one-time developer fee
- Complete business profile and payment information
- Accept Google Play policies

### 4. Create App Listing in Play Console

**Title:** free basic period tracker: no ads (max 50 chars ✓)

**Short Description (80 chars):**
> Track your period privately. No ads, no tracking, no backend servers.

**Full Description (4000 chars):**
```
free basic period tracker is a completely private, offline period tracking app 
with no ads, no tracking, and no servers accessing your data.

📱 Features:
✓ Track your period, fertile window, and ovulation dates
✓ Get predictions for your next period (after 2 cycles)
✓ Beautiful calendar view with color-coded cycle phases
✓ Cycle length and bleeding duration statistics
✓ Trend charts showing your cycle patterns
✓ Export your data as JSON for backup
✓ Import data from backup
✓ Scheduled email reminders (optional)
✓ Home screen widget (Android)
✓ Dark mode support
✓ 7 languages: German, English, Spanish, French, Russian, Ukrainian, Arabic

🔒 Privacy First:
- All your data stays on your device
- No internet connection required
- No account, login, or registration
- We don't see, store, or have access to your data
- Open for security audits
- GPLv3 licensed

💻 Technical:
- Built with React Native and Expo
- Uses local storage only
- No third-party analytics or tracking
- No cloud synchronization
- Works offline completely

Perfect for anyone who wants complete control and privacy for their health data.
```

**Category:** Health & Fitness  
**Content Rating:** Everyone  

### 5. Add Screenshots to Listing

Add 3-5 screenshots (540×1024 recommended, or 1080×1920):

1. **Home Screen** - Calendar with cycles visible
   - Shows the calendar with colored period days
   - Prediction card "24 days until next period"
   - Legend explaining colors
   
2. **Insights Screen** - Statistics
   - Shows 3 recorded cycles
   - Average cycle length: 28 days
   - Trend chart
   
3. **Settings Screen** - Configuration options
   - Export/Import options
   - Email scheduling
   - Theme toggle

### 6. Upload Assets to Play Console

1. **Feature Graphic** (1024×500 PNG)
   - Use `assets/feature-graphic.png`
   
2. **App Icon** (512×512+ PNG)
   - Use `assets/icon.png`
   
3. **Screenshots** (540×1024 or 1080×1920 PNG)
   - Home screen
   - Insights screen
   - Settings screen

### 7. Content Rating Questionnaire

In Play Console → App Content → Content Rating:
- Privacy: "No personal data collected"
- Health: "Health/Medical information tracked" (period tracking)
- Other categories: "No" to all violence, adult content, etc.

### 8. App Signing

- Google Play handles signing automatically
- You'll create/upload signing key through Play Console

### 9. Publishing Settings

- **Price:** Free
- **Countries:** Select all or choose specific regions
- **Content Guidelines:** Review and accept all policies
- **Target Audience:** Adults interested in health/fertility tracking

## Step-by-Step Submission Process

1. **In Play Console:**
   - Create new app → Package name: `com.knoppninchen.period`
   - Select app category: Health & Fitness
   
2. **Fill Store Listing** (left sidebar → Store listing):
   - Title, short description, full description
   - Screenshots (upload 3-5 PNG images)
   - Feature graphic
   - App icon
   
3. **Upload AAB File** (left sidebar → Release management):
   - Download latest build from EAS Build
   - Upload to Production track
   
4. **Complete Content Rating** (left sidebar → Content rating):
   - Answer questionnaire
   - Get content rating
   
5. **Review Policies** (left sidebar → App content):
   - Accept all Play Store policies
   - Confirm privacy policy URL
   
6. **Set Pricing & Distribution** (left sidebar → Pricing & distribution):
   - Free app
   - Select countries to distribute in
   
7. **Submit for Review:**
   - Click "Send for review"
   - Review process typically takes 1-3 hours
   - May be expedited for health apps

## After Publication

### Monitoring
- Check Play Console daily for the first week
- Monitor crash reports and reviews
- Respond to user feedback

### Updates
1. Make changes to source code
2. Bump version code and version name in app.json
3. Build new AAB with `eas build --platform android --release`
4. Upload to Play Console → Internal testing
5. Test thoroughly
6. Promote to Production track
7. Submit for review

### Marketing
- Share link: https://play.google.com/store/apps/details?id=com.knoppninchen.period
- Create GitHub releases with APK
- Post to privacy-focused app communities
- Share on social media if desired

## Files Created for Play Store

- `assets/feature-graphic.png` - Feature graphic for store listing
- `convert-svg.js` - Script to convert SVG to PNG
- `PLAY_STORE_GUIDE.md` - This file
- Privacy Policy: https://raw.githubusercontent.com/knoppninchen/app-policies/main/free-period-app-privacy.md

## Troubleshooting

**APK won't install?**
- Ensure build uses targetSdk 34
- Check that you're using correct package name

**Screenshots too blurry?**
- Use at least 540×1024 resolution
- 1080×1920 is recommended for clarity

**Crash on startup?**
- Verify AsyncStorage initialization
- Check logs: `adb logcat | grep period`

**App marked as not free?**
- Verify in Pricing & distribution: Price = Free
- Remove any in-app purchases

## Support

For issues:
1. Check privacy policy accuracy
2. Review all screenshots for clarity
3. Test APK on multiple Android versions
4. Check Play Console for messages from Google
5. Contact Google Play Developer Support if needed

---

**Ready to publish? Good luck! 🚀**
