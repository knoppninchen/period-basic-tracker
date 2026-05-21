# GitHub Pages Setup for Privacy Policy

## Current Status

❌ **Privacy policy not showing?** This is because:

1. **Repository is likely private** - GitHub Pages doesn't work with private repos unless you have GitHub Pro
2. **Correct URL should be:** `https://knoppninchen.github.io/free-period-app/privacy.md` (not `/free/`)
3. **Privacy policy location:** `docs/privacy.md` in the repository

## Solution: Make Repository Public

This is the easiest solution since the app is open-source and the privacy policy should be public anyway.

### Steps:

1. **Go to GitHub repository settings:**
   - Open https://github.com/knoppninchen/free-period-app
   - Click **Settings** (top right)
   - Scroll to **Danger Zone** (bottom)

2. **Change repository visibility:**
   - Click **Change repository visibility**
   - Select **Public**
   - Type your repository name to confirm
   - Click **I understand, change repository visibility**

3. **Enable GitHub Pages:**
   - Go to **Settings** → **Pages** (left sidebar)
   - Under "Source", select **Deploy from a branch**
   - Select **main** branch and **/docs** folder
   - Click **Save**

4. **Verify it's working:**
   - Wait 30-60 seconds for GitHub to build the site
   - Visit: https://knoppninchen.github.io/free-period-app/privacy.md
   - You should see the privacy policy

5. **Update app.json** (already done):
   ```json
   "privacy": "https://knoppninchen.github.io/free-period-app/privacy.md"
   ```

## Alternative: Keep Repository Private

If you want to keep the repository private, you have these options:

### Option 1: GitHub Pro (Paid)
- Cost: $4/month
- Enables GitHub Pages for private repos
- Best if you want to keep everything on GitHub

### Option 2: Use Netlify (Free)
1. Create account at https://netlify.com
2. Connect GitHub repository
3. Drag and drop the `docs/` folder to Netlify
4. Get a free domain like `free-period-app.netlify.app`
5. Update privacy URL in app.json

### Option 3: Use Vercel (Free)
1. Create account at https://vercel.com
2. Import GitHub repository
3. Configure to deploy `docs/` directory
4. Get a free domain
5. Update privacy URL in app.json

### Option 4: Separate Public Repository
1. Create a new PUBLIC repository: `knoppninchen/free-period-app-docs`
2. Add only the `docs/` folder to it
3. Enable GitHub Pages on the public repo
4. URL: `https://knoppninchen.github.io/free-period-app-docs/privacy.md`
5. Update app.json with new URL

## Current File Structure

```
free-period-app/
├── docs/
│   ├── privacy.md        ← Privacy policy for GitHub Pages
│   └── index.html        ← (Optional) Landing page
├── PRIVACY_POLICY.md     ← Backup copy in root
├── app.json              ← Updated with correct URL
└── ... other files
```

## Verification Checklist

After making changes, verify:

- [ ] Repository is public (or you have GitHub Pro)
- [ ] GitHub Pages enabled in Settings → Pages
- [ ] Branch set to `main` and folder set to `/docs`
- [ ] Can access privacy policy at URL in browser
- [ ] URL in app.json matches exactly
- [ ] Files are pushed to GitHub
- [ ] Wait 5-10 minutes for GitHub to build site

## For Google Play Store

When submitting app to Google Play:

1. **Copy privacy policy URL:** `https://knoppninchen.github.io/free-period-app/privacy.md`
2. **In Play Console → Store listing:**
   - Find "Privacy policy" field
   - Paste the URL
   - Save changes

The URL must be accessible and show the complete privacy policy.

## Testing

```bash
# Test if privacy policy is accessible
curl -I https://knoppninchen.github.io/free-period-app/privacy.md

# Should return HTTP 200 (not 404)
```

---

**Recommended Action:** Make the repository public. This is the simplest solution and aligns with open-source principles.
