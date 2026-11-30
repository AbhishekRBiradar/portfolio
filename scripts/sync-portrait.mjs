import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

const targetCutoutPng = path.join(publicDir, 'portrait-cutout.png');
const targetChromaJpg = path.join(publicDir, 'portrait-chroma.jpg');

const candidateSources = [
  'C:\\Users\\Akshay\\.gemini\\antigravity\\brain\\73cb9f7b-82b2-4e99-95b8-307532c0656a\\portrait_cutout_chroma_v2_1795963248571.jpg',
  'C:\\Users\\Akshay\\.gemini\\antigravity\\brain\\73cb9f7b-82b2-4e99-95b8-307532c0656a\\portrait_cutout_chroma_1795963222011.jpg',
  'C:\\Users\\Akshay\\.gemini\\antigravity\\brain\\73cb9f7b-82b2-4e99-95b8-307532c0656a\\.user_uploaded\\media_1795962892711_9da4c245.jpg',
];

fs.mkdirSync(publicDir, { recursive: true });

if (fs.existsSync(targetCutoutPng) || fs.existsSync(targetChromaJpg)) {
  process.exit(0);
}

const foundSource = candidateSources.find((src) => fs.existsSync(src));

if (foundSource) {
  fs.copyFileSync(foundSource, targetChromaJpg);
  console.log(`[sync-portrait] Copied portrait asset to public/portrait-chroma.jpg`);
} else {
  console.warn(
    '[sync-portrait] No local portrait asset found yet. Place a transparent PNG at public/portrait-cutout.png or the chroma-key portrait at public/portrait-chroma.jpg.'
  );
}
