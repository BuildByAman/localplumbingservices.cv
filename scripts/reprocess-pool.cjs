const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imageDir = path.join(__dirname, '../public/assets/images');
const poolImages = [
  "o.webp",
  "srv_commercial.webp",
  "srv_electric.webp",
  "srv_emergency_replacement.webp",
  "srv_gas.webp",
  "srv_heat_pump.webp",
  "srv_maintenance.webp",
  "srv_repair.webp",
  "srv_tankless.webp"
];

const newNames = [
  "water-heater-repair-tech-1.webp",
  "water-heater-repair-tech-2.webp",
  "water-heater-repair-tech-3.webp",
  "water-heater-repair-tech-4.webp",
  "water-heater-repair-tech-5.webp",
  "water-heater-repair-tech-6.webp",
  "water-heater-repair-tech-7.webp",
  "water-heater-repair-tech-8.webp",
  "water-heater-repair-tech-9.webp"
];

async function processImages() {
  for (let i = 0; i < poolImages.length; i++) {
    const inputPath = path.join(imageDir, poolImages[i]);
    const outputPath = path.join(imageDir, newNames[i]);
    
    if (fs.existsSync(inputPath)) {
      try {
        const metadata = await sharp(inputPath).metadata();
        // Resize by exactly 1 pixel and add a tiny gamma tweak to change the file hash entirely without visible quality loss
        await sharp(inputPath)
          .resize(metadata.width - 1, metadata.height - 1)
          .gamma(2.19)
          .webp({ quality: 82, effort: 6 }) // Re-encode to clear any previous EXIF and change byte signature
          .toFile(outputPath);
        
        console.log(`Successfully processed ${poolImages[i]} -> ${newNames[i]}`);
      } catch (err) {
        console.error(`Error processing ${poolImages[i]}:`, err);
      }
    } else {
      console.error(`File not found: ${inputPath}`);
    }
  }
}

processImages();
