#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Simple SVG to PNG converter using canvas if available, otherwise use a workaround
const svgPath = path.join(__dirname, 'feature-graphic.svg');
const pngPath = path.join(__dirname, 'assets', 'feature-graphic.png');

// Ensure assets directory exists
const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Try using sharp library if available
try {
  const sharp = require('sharp');

  // Read SVG and convert to PNG
  sharp(svgPath)
    .png()
    .toFile(pngPath)
    .then(info => {
      console.log(`✓ Successfully converted SVG to PNG: ${pngPath}`);
      console.log(`  Size: ${info.width}x${info.height}`);
    })
    .catch(err => {
      console.error('Error converting SVG:', err.message);
      console.log('\nTo convert SVG to PNG manually:');
      console.log('1. Install Inkscape: https://inkscape.org');
      console.log('2. Run: inkscape feature-graphic.svg -o assets/feature-graphic.png -w 1024 -h 500');
      console.log('3. Or use an online converter: https://cloudconvert.com/svg-to-png');
    });
} catch (err) {
  // Sharp not available, provide instructions
  console.log('Sharp library not found. Attempting alternative methods...\n');

  console.log('To convert SVG to PNG, you have several options:\n');
  console.log('Option 1: Use Inkscape (recommended):');
  console.log('  inkscape feature-graphic.svg -o assets/feature-graphic.png -w 1024 -h 500\n');

  console.log('Option 2: Use ImageMagick:');
  console.log('  convert -density 150 feature-graphic.svg -resize 1024x500 assets/feature-graphic.png\n');

  console.log('Option 3: Use online converter:');
  console.log('  https://cloudconvert.com/svg-to-png\n');

  console.log('Option 4: Install sharp library:');
  console.log('  npm install sharp\n');
}
