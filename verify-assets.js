/**
 * Asset Verification Script
 * Run this to check which assets are missing and which are present
 *
 * Usage: node verify-assets.js
 */

const fs = require('fs');
const path = require('path');

// Required assets
const requiredAssets = {
  'App Icons': [
    'assets/icon.png',
    'assets/splash.png',
    'assets/adaptive-icon.png',
    'assets/favicon.png',
  ],
  'Alphabet Images': [
    'assets/images/alphabet/apple.png',
    'assets/images/alphabet/ball.png',
    'assets/images/alphabet/cat.png',
    'assets/images/alphabet/dog.png',
    'assets/images/alphabet/elephant.png',
  ],
  'Alphabet Audio': [
    'assets/audio/words/apple.mp3',
    'assets/audio/words/ball.mp3',
    'assets/audio/words/cat.mp3',
    'assets/audio/words/dog.mp3',
    'assets/audio/words/elephant.mp3',
  ],
  'Number Images': [
    'assets/images/numbers/one-apple.png',
    'assets/images/numbers/two-mangoes.png',
    'assets/images/numbers/three-fish.png',
    'assets/images/numbers/four-balloons.png',
    'assets/images/numbers/five-stars.png',
  ],
  'Number Audio': [
    'assets/audio/numbers/one.mp3',
    'assets/audio/numbers/two.mp3',
    'assets/audio/numbers/three.mp3',
    'assets/audio/numbers/four.mp3',
    'assets/audio/numbers/five.mp3',
  ],
};

console.log('\n=== Kids Learning App - Asset Verification ===\n');

let totalAssets = 0;
let foundAssets = 0;
let missingAssets = 0;

Object.keys(requiredAssets).forEach(category => {
  console.log(`\n📁 ${category}:`);

  requiredAssets[category].forEach(assetPath => {
    totalAssets++;
    const fullPath = path.join(__dirname, assetPath);
    const exists = fs.existsSync(fullPath);

    if (exists) {
      const stats = fs.statSync(fullPath);
      const sizeKB = (stats.size / 1024).toFixed(2);
      console.log(`  ✅ ${assetPath} (${sizeKB} KB)`);
      foundAssets++;
    } else {
      console.log(`  ❌ ${assetPath} - MISSING`);
      missingAssets++;
    }
  });
});

console.log('\n=== Summary ===');
console.log(`Total assets checked: ${totalAssets}`);
console.log(`Found: ${foundAssets} ✅`);
console.log(`Missing: ${missingAssets} ❌`);
console.log(`Progress: ${((foundAssets / totalAssets) * 100).toFixed(1)}%\n`);

if (missingAssets === 0) {
  console.log('🎉 All assets are present! Your app is ready to run.\n');
} else {
  console.log('📝 See ASSET_CHECKLIST.md for the complete list of needed assets.');
  console.log('🔗 See FREE_ASSET_SOURCES.md for where to download free assets.\n');
}
