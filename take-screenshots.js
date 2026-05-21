#!/usr/bin/env node

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const SCREENSHOTS_DIR = path.join(__dirname, 'screenshots');

// Ensure screenshots directory exists
if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

async function takeScreenshots() {
  let browser;
  try {
    console.log('Starting browser...');
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Set mobile viewport (375x812 - iPhone)
    await page.setViewport({
      width: 375,
      height: 812,
      deviceScaleFactor: 1,
    });

    console.log('Navigating to app...');
    await page.goto('http://localhost:8081', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Wait for app to load
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Dismiss any welcome/info modals
    try {
      const dismissButtons = await page.$$('[role="button"]');
      for (const btn of dismissButtons) {
        const text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Dismiss') || text.includes('Close') || text.includes('OK')) {
          await btn.click();
          await new Promise(resolve => setTimeout(resolve, 500));
          break;
        }
      }
    } catch (e) {
      // Modal might not exist, that's fine
    }

    console.log('Taking screenshot 1: Home screen...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '01-home.png'),
      fullPage: true
    });
    console.log('✓ Saved: 01-home.png');

    // Click Statistik tab
    console.log('Clicking Statistik tab...');
    const statistikTab = await page.$('[role="tab"]');
    if (statistikTab) {
      const tabs = await page.$$('[role="tab"]');
      if (tabs.length > 1) {
        await tabs[1].click();
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    console.log('Taking screenshot 2: Insights screen...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '02-insights.png'),
      fullPage: true
    });
    console.log('✓ Saved: 02-insights.png');

    // Click Einstellungen tab
    console.log('Clicking Einstellungen tab...');
    const tabs = await page.$$('[role="tab"]');
    if (tabs.length > 3) {
      await tabs[3].click();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('Taking screenshot 3: Settings screen...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '03-settings.png'),
      fullPage: true
    });
    console.log('✓ Saved: 03-settings.png');

    console.log('\n✅ All screenshots saved to screenshots/ folder!');
    console.log('\nFiles created:');
    console.log('  - 01-home.png');
    console.log('  - 02-insights.png');
    console.log('  - 03-settings.png');

  } catch (error) {
    console.error('Error taking screenshots:', error.message);
    console.log('\nMake sure the Expo dev server is running:');
    console.log('  npx expo start --web');
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

takeScreenshots();
