import sharp from 'sharp';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const input = path.join(root, 'public', 'hero.jpg');
const output = path.join(root, 'public', 'favicon.png');

await sharp(input)
  .resize(32, 32)
  .png()
  .toFile(output);
console.log('Generated public/favicon.png (32x32) from hero.jpg');
