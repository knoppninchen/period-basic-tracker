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

    // Clear localStorage and reload to generate fresh sample data
    console.log('Clearing localStorage to generate fresh sample data...');
    await page.evaluate(() => {
      localStorage.clear();
    });

    // Reload to generate fresh sample data with cycles
    await page.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Wait for app to fully load with sample data
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Taking screenshot 1: Home screen...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '01-home.png'),
      fullPage: false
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
      fullPage: false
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
      fullPage: false
    });
    console.log('✓ Saved: 03-info.png');

    // Click Einstellungen/Settings tab
    console.log('Clicking Settings tab...');
    const tabs3 = await page.$$('[role="tab"]');
    if (tabs3.length > 3) {
      await tabs3[3].click();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('Taking screenshot 4: Settings screen (top)...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '04-settings.png'),
      fullPage: false
    });
    console.log('✓ Saved: 04-settings.png');

    // Scroll down in Settings to show period reminder
    console.log('Scrolling down in Settings to show reminder feature...');
    // Move mouse to center of page and scroll down
    await page.mouse.move(187, 400); // Center of 375px width viewport
    await page.mouse.wheel({ deltaY: 800 }); // Scroll down
    await new Promise(resolve => setTimeout(resolve, 800));

    // Also try setting scroll on the scrollable container
    await page.evaluate(() => {
      const scrollableContainers = document.querySelectorAll('[style*="overflow"]');
      for (const container of scrollableContainers) {
        if (container.scrollHeight > container.clientHeight) {
          container.scrollTop += 500;
        }
      }
    });
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log('Taking screenshot 5: Settings with reminder scrolled down...');
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, '05-settings-reminder.png'),
      fullPage: false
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
