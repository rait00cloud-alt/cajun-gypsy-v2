(async () => {
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const baseDir = './public';
const supportedFormats = ['.jpg', '.jpeg', '.png'];

function findImages(dir) {
  const results = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...findImages(fullPath));
      } else if (supportedFormats.includes(path.extname(entry.name).toLowerCase())) {
        results.push(fullPath);
      }
    }
  } catch (e) {
    // skip
  }
  return results;
}

const images = findImages(baseDir);
console.log(`Found ${images.length} images to convert`);

let successCount = 0;
let errorCount = 0;

for (const imgPath of images) {
  try {
    const relativePath = path.relative(baseDir, imgPath);
    const webpPath = imgPath.replace(path.extname(imgPath), '.webp');
    
    await sharp(imgPath)
      .webp({ quality: 80 })
      .toFile(webpPath);
    
    console.log(`Converted: ${relativePath} -> ${path.basename(webpPath)}`);
    successCount++;
  } catch (err) {
    console.error(`Error converting ${imgPath}:`, err.message);
    errorCount++;
  }
}

console.log(`\nDone! Converted: ${successCount}, Errors: ${errorCount}`);
})();