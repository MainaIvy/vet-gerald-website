import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const inputDir = path.join(process.cwd(), 'frontend/public/images')

const images = [
  { name: 'hero-dogs', input: 'hero-dogs.jpg', output: 'hero-dogs.webp', width: 1400 },
  { name: 'gerald-2', input: 'gerald-2.jpg', output: 'gerald-2.webp', width: 1400 },
  { name: 'collars', input: 'shop/collars.jpg', output: 'shop/collars.webp', width: 800 },
  { name: 'deshedders', input: 'shop/deshedders.jpg', output: 'shop/deshedders.webp', width: 800 },
  { name: 'harness', input: 'shop/harness.jpg', output: 'shop/harness.webp', width: 800 },
  { name: 'leash', input: 'shop/leash.jpg', output: 'shop/leash.webp', width: 800 },
  { name: 'display', input: 'shop/display.jpg', output: 'shop/display.webp', width: 800 },
]

async function convert() {
  console.log('Converting images to WebP...')
  let totalBefore = 0
  let totalAfter = 0

  for (const img of images) {
    const inputPath = path.join(inputDir, img.input)
    const outputPath = path.join(inputDir, img.output)

    if (!fs.existsSync(inputPath)) {
      console.log(`⚠ Missing: ${inputPath}`)
      continue
    }

    // Ensure output directory exists
    const outputDir = path.dirname(outputPath)
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    const before = fs.statSync(inputPath).size
    totalBefore += before

    await sharp(inputPath)
      .resize({ width: img.width, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(outputPath)

    const after = fs.statSync(outputPath).size
    totalAfter += after

    const savings = ((before - after) / before * 100).toFixed(1)
    console.log(`✓ ${img.output}: ${(before/1024).toFixed(1)} KB → ${(after/1024).toFixed(1)} KB (${savings}% smaller)`)
  }

  console.log(`\nTotal: ${(totalBefore/1024).toFixed(1)} KB → ${(totalAfter/1024).toFixed(1)} KB (${((totalBefore-totalAfter)/totalBefore*100).toFixed(1)}% smaller)`)
}

convert().catch(console.error)