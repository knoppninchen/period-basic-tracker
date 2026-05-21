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

    // Reset app state to show welcome modal
    console.log('Resetting app state to show welcome modal...');
    await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('app.state.v1') || '{}');
      state.settings = state.settings || {};
      state.settings.welcomeShown = false;
      localStorage.setItem('app.state.v1', JSON.stringify(state));
    });

    // Reload to see the welcome modal
    await page.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Wait for app to load
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Click "Weiter" button to dismiss welcome modal
    try {
      console.log('Looking for Weiter button...');
      const buttons = await page.$$('[role="button"]');
      for (const btn of buttons) {
        const text = await page.evaluate(el => el.textContent, btn);
        if (text.trim().includes('Weiter')) {
          console.log('Found Weiter button, clicking...');
          await btn.click();
          await new Promise(resolve => setTimeout(resolve, 1000));
          break;
        }
      }
    } catch (e) {
      console.log('No Weiter button found or error:', e.message);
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

    // Click Info tab
    console.log('Clicking Info tab...');
    const tabs2 = await page.$$('[role="tab"]');
    if (tabs2.length > 2) {
      await tabs2[2].click();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('Taking screenshot 3: Info screen...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '03-info.png'),
      fullPage: true
    });
    console.log('✓ Saved: 03-info.png');

    // Click Einstellungen/Settings tab
    console.log('Clicking Settings tab...');
    const tabs3 = await page.$$('[role="tab"]');
    if (tabs3.length > 3) {
      await tabs3[3].click();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('Taking screenshot 4: Settings screen...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '04-settings.png'),
      fullPage: true
    });
    console.log('✓ Saved: 04-settings.png');

    // Scroll down in Settings to show period reminder
    console.log('Scrolling down in Settings to show reminder feature...');
    await page.evaluate(() => {
      const scrollableElement = document.querySelector('[role="main"]') || document.querySelector('.scrollView') || document.documentElement;
      scrollableElement.scrollTop = scrollableElement.scrollHeight;
    });
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log('Taking screenshot 5: Settings with reminder scrolled down...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '05-settings-reminder.png'),
      fullPage: true
    });
    console.log('✓ Saved: 05-settings-reminder.png');

    console.log('\n✅ All screenshots saved to screenshots/ folder!');
    console.log('\nFiles created:');
    console.log('  - 01-home.png');
    console.log('  - 02-insights.png');
    console.log('  - 03-info.png');
    console.log('  - 04-settings.png');
    console.log('  - 05-settings-reminder.png');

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
