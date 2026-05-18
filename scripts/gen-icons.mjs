// Generate pink icons with baked-in rounded corners.
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const body = Buffer.concat([typeBuf, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

// Returns true if pixel (x,y) is inside the rounded-rectangle mask.
function insideRoundedRect(x, y, w, h, r) {
  if (x < 0 || y < 0 || x >= w || y >= h) return false;
  const cx = x < r ? r : x >= w - r ? w - r - 1 : x;
  const cy = y < r ? r : y >= h - r ? h - r - 1 : y;
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

function makePng(width, height, [r, g, b], cornerRadius) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const rowLen = 1 + width * 4;
  const raw = Buffer.alloc(rowLen * height, 0);
  for (let y = 0; y < height; y++) {
    const off = y * rowLen;
    raw[off] = 0; // filter none
    for (let x = 0; x < width; x++) {
      const p = off + 1 + x * 4;
      if (cornerRadius > 0 && !insideRoundedRect(x, y, width, height, cornerRadius)) {
        // transparent outside the rounded rect
        raw[p] = 0; raw[p + 1] = 0; raw[p + 2] = 0; raw[p + 3] = 0;
      } else {
        raw[p] = r; raw[p + 1] = g; raw[p + 2] = b; raw[p + 3] = 255;
      }
    }
  }
  const idat = deflateSync(raw, { level: 9 });

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const PINK = [0xe9, 0x1e, 0x63];
const outDir = join(__dirname, '..', 'assets');

// icon.png: 1024×1024 with ~22% corner radius (≈225px) — baked rounded corners for stores
writeFileSync(join(outDir, 'icon.png'), makePng(1024, 1024, PINK, 225));
// adaptive-icon.png: flat square — Android system applies the mask shape
writeFileSync(join(outDir, 'adaptive-icon.png'), makePng(1024, 1024, PINK, 0));
// splash and favicon: small, no rounding needed
writeFileSync(join(outDir, 'splash-icon.png'), makePng(512, 512, PINK, 0));
writeFileSync(join(outDir, 'favicon.png'), makePng(64, 64, PINK, 0));
console.log('Wrote pink icons to', outDir);
