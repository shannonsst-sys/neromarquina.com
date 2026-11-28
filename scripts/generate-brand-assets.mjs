import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const svg = await readFile(path.join(root, "public/favicon.svg"));
await sharp(svg).resize(180, 180).png().toFile(path.join(root, "public/apple-touch-icon.png"));

const png32 = await sharp(svg).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(path.join(root, "public/favicon.ico"), Buffer.concat([header, png32]));

const overlay = Buffer.from(`<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#050505" stop-opacity="0.88"/>
      <stop offset="0.48" stop-color="#050505" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#050505" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#shade)"/>
  <circle cx="92" cy="268" r="34" fill="#050505" stroke="#b9934f" stroke-width="2"/>
  <text x="92" y="276" text-anchor="middle" font-family="Georgia, 'Liberation Serif', 'Times New Roman', serif" font-size="20" fill="#f7f1e6">NM</text>
  <text x="146" y="258" font-family="Georgia, 'Liberation Serif', 'Times New Roman', serif" font-size="64" fill="#f7f1e6">Nero Marquina</text>
  <text x="148" y="302" font-family="Georgia, 'Liberation Serif', 'Times New Roman', serif" font-size="18" letter-spacing="3" fill="#b9934f">STONE FACTORY</text>
  <text x="78" y="390" font-family="Georgia, 'Liberation Serif', 'Times New Roman', serif" font-size="28" fill="#f7f1e6">Black marble slabs and custom fabrication</text>
  <text x="78" y="432" font-family="Inter, 'Liberation Sans', sans-serif" font-size="20" fill="#f7f1e6">Shuitou, Nan'an, Fujian</text>
</svg>`);

await sharp(path.join(root, "public/assets/images/optimized/hero/nero-marquina-hero.webp"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 82 })
  .toFile(path.join(root, "public/og/nero-marquina-og.jpg"));

const meta = await sharp(path.join(root, "public/og/nero-marquina-og.jpg")).metadata();
if (meta.width !== 1200 || meta.height !== 630) {
  throw new Error(`OG image is ${meta.width}x${meta.height}`);
}
console.log("wrote favicon.ico, apple-touch-icon.png, and 1200x630 og image");
