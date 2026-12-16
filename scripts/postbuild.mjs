import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

function hasHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return false
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (hasHtmlFiles(full)) return true
    } else if (entry.name.endsWith('.html')) {
      return true
    }
  }
  return false
}

function copyHtmlTree(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name)
    const destPath = path.join(destDir, entry.name)
    if (entry.isDirectory()) {
      copyHtmlTree(srcPath, destPath)
    } else if (entry.name.endsWith('.html')) {
      fs.mkdirSync(path.dirname(destPath), { recursive: true })
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

const defaultSiteDir = path.resolve('.next/server/app')
const routeCacheAppDir = path.resolve('.next/server/route-cache/APP_PAGE')
const tempSiteDir = path.resolve('.next/pagefind-site')
const outputPath = path.resolve('public/_pagefind')

let siteDir = defaultSiteDir
let useTempDir = false

if (!hasHtmlFiles(defaultSiteDir) && fs.existsSync(routeCacheAppDir)) {
  fs.rmSync(tempSiteDir, { recursive: true, force: true })
  fs.mkdirSync(tempSiteDir, { recursive: true })

  for (const entry of fs.readdirSync(routeCacheAppDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const dollarDir = path.join(routeCacheAppDir, entry.name, '$')
    if (fs.existsSync(dollarDir)) {
      copyHtmlTree(dollarDir, tempSiteDir)
    }
  }

  siteDir = tempSiteDir
  useTempDir = true
}

const pagefindBin = path.resolve(
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'pagefind.cmd' : 'pagefind'
)

try {
  execFileSync(pagefindBin, ['--site', siteDir, '--output-path', outputPath], {
    stdio: 'inherit',
    shell: process.platform === 'win32'
  })
} finally {
  if (useTempDir) {
    fs.rmSync(tempSiteDir, { recursive: true, force: true })
  }
}
