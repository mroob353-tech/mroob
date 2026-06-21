import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";

const INPUT = "public/logo.png";
const OUTPUT = "public/logo.png";
const THRESHOLD = 230;

// Step 1: make white pixels transparent
const { data, info } = await sharp(readFileSync(INPUT))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const pixels = new Uint8Array(data);
let transparentCount = 0;

for (let i = 0; i < pixels.length; i += 4) {
  if (pixels[i] > THRESHOLD && pixels[i + 1] > THRESHOLD && pixels[i + 2] > THRESHOLD) {
    pixels[i + 3] = 0;
    transparentCount++;
  }
}

// Step 2: trim transparent edges to tighten bounding box around logo
const result = await sharp(Buffer.from(pixels), {
  raw: { width, height, channels },
})
  .png()
  .trim({ threshold: 0 })
  .toBuffer();

// Check final dimensions
const finalMeta = await sharp(result).metadata();
writeFileSync(OUTPUT, result);

console.log(`✓ Transparent pixels: ${transparentCount.toLocaleString()}`);
console.log(`✓ Original size: ${width}×${height}px`);
console.log(`✓ Trimmed size:  ${finalMeta.width}×${finalMeta.height}px`);
console.log(`✓ Saved to ${OUTPUT}`);
