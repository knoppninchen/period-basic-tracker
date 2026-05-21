# Google Play Store Screenshots

## How to Capture Screenshots

1. **Start the Expo dev server:**
   ```bash
   npx expo start --web
   ```

2. **Open in mobile viewport (375×812):**
   - Open http://localhost:8081 in Chrome
   - Press F12 to open DevTools
   - Click device/phone icon to toggle device emulation
   - Select "iPhone SE" or set custom dimensions: 375×812

3. **Navigate to each screen and capture:**

### Screenshot 1: Home Screen (Periode)
**File:** `screenshots/01-home-calendar.png`

Shows:
- Calendar with 3 cycles of data
- Colored period days (pink/magenta)
- Colored ovulation days (purple)
- Prediction card: "24 Tage bis zur nächsten Periode" (24 days until next period)
- Calendar legend explaining colors:
  - Period (pink dot)
  - Ovulation (purple dot)
  - Fertile window (light purple)
  - Predicted (outlined circle)
- Three action buttons: Start Bleeding, End Bleeding, Ovulation
- "Ich bin schwanger" (I'm pregnant) button

**Steps:**
1. Ensure app loaded with sample data (3 cycles)
2. Tabs should show at bottom
3. Take screenshot of full home screen

### Screenshot 2: Insights/Statistics (Statistik)
**File:** `screenshots/02-insights-statistics.png`

Shows:
- Standard values section (defaults before 2 cycles)
- Statistics section showing:
  - Erfasste Zyklen: 3 (Recorded cycles: 3)
  - Mittlere Zyklus​länge: 28.0 T (Average cycle length: 28 days)
  - Mittlere Blutungsdauer: 5.0 T (Average bleeding duration: 5 days)
  - Mittlungsfenster: 6 (Averaging window: 6 cycles)
- Trend charts:
  - Zykluslänge im Verlauf (Cycle length over time) - shows line chart
  - Blutungsdauer im Verlauf (Bleeding duration over time)

**Steps:**
1. Click on "Statistik" tab at bottom
2. Scroll down to show full statistics
3. Take screenshot

### Screenshot 3: Settings (Einstellungen)
**File:** `screenshots/03-settings-options.png`

Shows:
- Export / Import section
  - "Jetzt exportieren (JSON)" button (Export now as JSON)
  - "Aus JSON importieren" button (Import from JSON)
- Geplanter E-Mail-Export (Scheduled email export)
  - Toggle for Active/Inactive
  - Frequency: weekly/monthly dropdown
  - Recipient email field
  - "Jetzt per E-Mail senden" button
- Erinnerung vor der Periode (Period reminders)
  - Toggle for enable/disable
  - Lead time setting
- Startbildschirm-Widget section
  - "Widget hinzufügen" button (Add widget)
- Farbschema (Color scheme)
  - "Weiß & Pink" button (selected)
  - "Schwarz & Blau" button
- Sprache (Language)
  - Multiple language buttons

**Steps:**
1. Click on "Einstellungen" tab at bottom
2. Scroll to show main settings options
3. Take screenshot

## Recommended Dimensions

**Mobile Screenshots for Play Store:**
- Minimum: 540×960
- Recommended: 1080×1920
- Current previewed: 375×812 (perfect for development, can be used as-is)

## Google Play Store Requirements

- Format: PNG or JPEG
- At least 2 screenshots
- Up to 8 screenshots recommended
- 3-5 is typical for app listing
- Images display in order added
- Minimum 320×426 pixels
- Maximum 3440×3440 pixels
- Aspect ratio: 9:16 (portrait recommended for mobile apps)

## File Naming Convention

```
screenshots/
├── 01-home-calendar.png
├── 02-insights-statistics.png
├── 03-settings-options.png
├── 04-info-education.png (optional)
└── 05-dark-theme.png (optional)
```

## How to Upload to Play Console

1. Go to Google Play Console
2. Select your app
3. Left sidebar → **Store listing**
4. Scroll to **Screenshots** section
5. Click **Add Screenshots**
6. Select **Phone screenshots**
7. Upload your PNG/JPEG files
8. Arrange in desired order (they appear left-to-right in store listing)
9. Save changes

## Notes

- Screenshots should show real app functionality with sample data loaded
- The app comes pre-loaded with 3 cycles of data for demo purposes
- Calendar legend is visible on home screen (added in latest update)
- All feature buttons are functional and clickable
- Dark theme toggle is available in Settings tab
- Multiple languages supported (7 languages total)

---

**Current Status:** Screenshots should be captured at 375×812 viewport from Expo web preview for best clarity.
