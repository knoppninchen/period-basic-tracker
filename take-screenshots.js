#!/usr/bin/env node
/**
 * Screenshot generator for Google Play Store.
 *
 * Key principle: use phone-sized CSS viewport + high deviceScaleFactor
 * so the app renders like a real phone (not a stretched desktop page).
 *
 *   phone  — CSS 540×960 @ 2×     → 1080×1920 physical  (portrait)
 *   tab7   — CSS 960×600 @ 2×     → 1920×1200 physical   (landscape)
 *   tab10  — CSS 1280×800 @ 2×    → 2560×1600 physical   (landscape)
 *
 * All dimensions >= 1080 px on each side ✓
 *
 * Data: 7 cycles over 6 months with varying lengths.
 * Today = 2026-05-25.  Next period = 2026-05-29  →  "4 days until next period".
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// Device profiles  (cssW/cssH = CSS pixels, dSF = deviceScaleFactor)
// ---------------------------------------------------------------------------
const DEVICES = [
  { name: 'phone', cssW: 540, cssH: 960, dSF: 2.0 },    // portrait phone → 1080×1920 physical
  { name: 'tab7',  cssW: 960, cssH: 800, dSF: 2    },   // 7" landscape  → 1920×1600
  { name: 'tab10', cssW: 1280, cssH: 800, dSF: 2   },   // 10" landscape
];

// ---------------------------------------------------------------------------
// Dummy state  (today = 2026-05-25)
// Cycle lengths: 28 28 29 27 28 28 → mean 28 d
// Next predicted: 2026-05-01 + 28 = 2026-05-29 → 4 days away
// ---------------------------------------------------------------------------
const DUMMY_STATE = {
  cycles: [
    { id: 'c1', bleedingStart: '2025-11-14', bleedingEnd: '2025-11-18', ovulationDate: '2025-11-28' },
    { id: 'c2', bleedingStart: '2025-12-12', bleedingEnd: '2025-12-17', ovulationDate: '2025-12-26' },
    { id: 'c3', bleedingStart: '2026-01-09', bleedingEnd: '2026-01-13', ovulationDate: '2026-01-23' },
    { id: 'c4', bleedingStart: '2026-02-07', bleedingEnd: '2026-02-12', ovulationDate: '2026-02-21' },
    { id: 'c5', bleedingStart: '2026-03-06', bleedingEnd: '2026-03-10', ovulationDate: '2026-03-20' },
    { id: 'c6', bleedingStart: '2026-04-03', bleedingEnd: '2026-04-07', ovulationDate: '2026-04-17' },
    { id: 'c7', bleedingStart: '2026-05-01', bleedingEnd: '2026-05-05', ovulationDate: null },
  ],
  pregnancy: null,
  previousPregnancies: [],
  settings: {
    theme: 'light-pink',
    averageWindow: 6,
    defaultCycleLength: 28,
    defaultBleedingLength: 5,
    locale: 'en',
    welcomeShown: true,
    email:            { enabled: false, frequency: 'monthly', recipient: null },
    upcomingReminder: { enabled: false, leadDays: 2 },
  },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function ensureDir(d) { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); }
const wait = ms => new Promise(r => setTimeout(r, ms));

async function clickTab(page, index) {
  const tabs = await page.$$('[role="tab"]');
  if (tabs[index]) { await tabs[index].click(); await wait(1200); }
}

async function scrollDown(page, cssX, px) {
  await page.mouse.move(cssX / 2, 400);
  await page.mouse.wheel({ deltaY: px });
  await page.evaluate(amount => {
    document.querySelectorAll('[style*="overflow"]').forEach(el => {
      if (el.scrollHeight > el.clientHeight) el.scrollTop += amount;
    });
  }, px);
  await wait(700);
}

async function shot(page, filePath) {
  await page.screenshot({ path: filePath, fullPage: false });
  console.log(`  ✓ ${path.basename(filePath)}`);
}

// ---------------------------------------------------------------------------
// Per-device capture sequence
// ---------------------------------------------------------------------------
async function captureDevice(browser, device, outDir) {
  const { name, cssW, cssH, dSF } = device;
  const physW = Math.round(cssW * dSF);
  const physH = Math.round(cssH * dSF);
  console.log(`\n📱 ${name}  CSS ${cssW}×${cssH} @ ${dSF}×  →  ${physW}×${physH} physical`);
  ensureDir(outDir);

  const page = await browser.newPage();
  await page.setViewport({ width: cssW, height: cssH, deviceScaleFactor: dSF });

  await page.goto('http://localhost:8081', { waitUntil: 'networkidle2', timeout: 60000 });

  // Inject dummy state directly into localStorage
  await page.evaluate(state => {
    localStorage.clear();
    localStorage.setItem('app.state.v1', JSON.stringify(state));
  }, DUMMY_STATE);
  await page.reload({ waitUntil: 'networkidle2', timeout: 60000 });
  await wait(3000);

  // 1 — Home
  await clickTab(page, 0);
  await shot(page, path.join(outDir, '01-home.png'));

  // 2 — Insights
  await clickTab(page, 1);
  await shot(page, path.join(outDir, '02-insights.png'));

  // 3 — Info
  await clickTab(page, 2);
  await shot(page, path.join(outDir, '03-info.png'));

  // 4 — Settings top
  await clickTab(page, 3);
  await shot(page, path.join(outDir, '04-settings-top.png'));

  // 5 — Settings bottom (theme / language / legal section)
  await scrollDown(page, cssW, 1200);
  await shot(page, path.join(outDir, '05-settings-bottom.png'));

  await page.close();
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const rootDir = path.join(__dirname, 'screenshots');
  ensureDir(rootDir);

  console.log('Launching browser…');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    for (const device of DEVICES) {
      await captureDevice(browser, device, path.join(rootDir, device.name));
    }
    console.log('\n✅ All screenshots saved to screenshots/<device>/');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();
