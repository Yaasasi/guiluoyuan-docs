import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const GALLERY_DIR = path.resolve('public/images/gallery')
const DATA_FILE = path.resolve('data/gallery.js')
const MAX_WIDTH = 1920
const WEBP_QUALITY = 82
const SOURCE_EXT_RE = /\.(png|jpe?g)$/i

function formatMB(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

function collectSourceImages(dir) {
  if (!fs.existsSync(dir)) return []
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectSourceImages(full))
    } else if (SOURCE_EXT_RE.test(entry.name)) {
      files.push(full)
    }
  }
  return files
}

async function optimizeImage(filePath) {
  const beforeBytes = fs.statSync(filePath).size
  const webpPath = filePath.replace(SOURCE_EXT_RE, '.webp')

  await sharp(filePath)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 5 })
    .toFile(webpPath)

  const afterBytes = fs.statSync(webpPath).size
  fs.unlinkSync(filePath)

  return { filePath, webpPath, beforeBytes, afterBytes }
}

function updateGalleryDataReferences(replacements) {
  if (replacements.length === 0 || !fs.existsSync(DATA_FILE)) return 0
  let content = fs.readFileSync(DATA_FILE, 'utf8')
  let updatedCount = 0

  for (const { fromUrl, toUrl } of replacements) {
    if (content.includes(fromUrl)) {
      content = content.replaceAll(fromUrl, toUrl)
      updatedCount++
    }
  }

  if (updatedCount > 0) {
    fs.writeFileSync(DATA_FILE, content, 'utf8')
  }
  return updatedCount
}

async function main() {
  const targets = collectSourceImages(GALLERY_DIR)
  if (targets.length === 0) {
    console.log('[optimize-gallery] All gallery images are already optimized.')
    return
  }

  let totalBefore = 0
  let totalAfter = 0
  const replacements = []
  const publicRoot = path.resolve('public')

  for (const filePath of targets) {
    const { webpPath, beforeBytes, afterBytes } = await optimizeImage(filePath)
    totalBefore += beforeBytes
    totalAfter += afterBytes

    const fromUrl = `/${path.relative(publicRoot, filePath).replace(/\\/g, '/')}`
    const toUrl = `/${path.relative(publicRoot, webpPath).replace(/\\/g, '/')}`
    replacements.push({ fromUrl, toUrl })
  }

  const updatedRefs = updateGalleryDataReferences(replacements)
  const savedPct = totalBefore > 0 ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1) : '0.0'

  console.log(
    `[optimize-gallery] Converted ${targets.length} images to WebP: ${formatMB(totalBefore)} -> ${formatMB(totalAfter)} (saved ${savedPct}%).`
  )
  if (updatedRefs > 0) {
    console.log(`[optimize-gallery] Updated ${updatedRefs} paths in data/gallery.js.`)
  }
}

main().catch(err => {
  console.error('[optimize-gallery] Error:', err)
  process.exit(1)
})
