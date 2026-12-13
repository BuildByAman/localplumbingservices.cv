const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', 'public', 'assets', 'images');

(async () => {
  try {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (file.match(/\.(png|jpe?g|webp)$/i)) {
        const ext = path.extname(file);
        const name = path.basename(file, ext);
        
        let newName = name;
        
        const inputPath = path.join(dir, file);
        const outputPath = path.join(dir, `${newName}.webp`);
        
        console.log(`Processing: ${file} -> ${newName}.webp`);
        
        // Resize to a max width of 800px to reduce size, and convert to webp with quality 75
        await sharp(inputPath)
          .resize({ width: 800, withoutEnlargement: true })
          .webp({ quality: 75, effort: 6 })
          .toFile(outputPath + '.tmp'); // write to temp first

        // Delete old file
        try {
          fs.unlinkSync(inputPath);
        } catch (e) {
          console.warn(`Could not delete ${inputPath}, skipping deletion...`);
        }
        
        // Rename temp to output
        fs.renameSync(outputPath + '.tmp', outputPath);
      }
    }
    console.log('Image processing complete!');
  } catch (err) {
    console.error('Error processing images:', err);
  }
})();
