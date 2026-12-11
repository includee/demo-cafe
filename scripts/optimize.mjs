// Usage: npm run images
// Reads every photo in public/images/generated/ (jpg, jpeg, png, webp) and writes
// public/images/<name>.webp (1800px wide) + public/images/<name>-800.webp (mobile).
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
const src = 'public/images/generated', out = 'public/images'
for (const f of fs.readdirSync(src).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
  const n = path.parse(f).name
  const img = sharp(`${src}/${f}`).rotate()
  await img.clone().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 76 }).toFile(`${out}/${n}.webp`)
  await img.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${out}/${n}-800.webp`)
  console.log('optimized', n)
}
