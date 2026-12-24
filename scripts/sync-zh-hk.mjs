import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import * as OpenCC from 'opencc-js'

const SRC_DIR = path.resolve('content/zh')
const DEST_DIR = path.resolve('content/zh-HK')
const toTraditionalHK = OpenCC.Converter({ from: 'cn', to: 'hk' })

const FRONTMATTER_TEXT_KEYS = new Set(['title', 'sidebarTitle', 'description'])

function convertMetaValue(val) {
  if (typeof val === 'string') {
    return toTraditionalHK(val)
  }
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    const out = {}
    for (const [k, v] of Object.entries(val)) {
      if (k === 'title' && typeof v === 'string') {
        out[k] = toTraditionalHK(v)
      } else if (k === 'href' && typeof v === 'string') {
        out[k] = v.replace(/^\/zh(\/|$)/, '/zh-HK$1')
      } else if (k === 'items' && v && typeof v === 'object') {
        out[k] = convertMetaRecord(v)
      } else {
        out[k] = v
      }
    }
    return out
  }
  return val
}

function convertMetaRecord(record) {
  const out = {}
  for (const [key, val] of Object.entries(record)) {
    out[key] = convertMetaValue(val)
  }
  return out
}

function convertFrontmatter(fmBlock) {
  return fmBlock
    .split('\n')
    .map(line => {
      const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
      if (!m) return line
      const [, key, rawVal] = m
      if (!FRONTMATTER_TEXT_KEYS.has(key)) return line
      return `${key}: ${toTraditionalHK(rawVal)}`
    })
    .join('\n')
}

function convertTextWithInlineCodeAndTags(text) {
  // Split out inline code (`...`), HTML/JSX tags (<...>), and markdown URLs ](...)
  const tokens = text.split(/(`[^`\n]*`|<\/?[A-Za-z][^>]*>|\]\([^)\n]+\))/g)
  return tokens
    .map(token => {
      if (!token) return token
      // Preserve inline code verbatim
      if (token.startsWith('`') && token.endsWith('`')) {
        return token
      }
      // Preserve HTML/JSX tags and attributes verbatim
      if (/^<\/?[A-Za-z][^>]*>$/.test(token)) {
        return token
      }
      // Preserve Markdown link/image URLs; rewrite /zh prefix to /zh-HK
      if (token.startsWith('](') && token.endsWith(')')) {
        const url = token.slice(2, -1)
        const rewritten = url.replace(/^\/zh(?=\/|$|#|\?)/, '/zh-HK')
        return `](${rewritten})`
      }
      return toTraditionalHK(token)
    })
    .join('')
}

function convertMdx(source) {
  const normalized = source.replace(/\r\n/g, '\n')

  // Extract YAML frontmatter if present
  let frontmatter = ''
  let body = normalized
  const fmMatch = normalized.match(/^(---\n)([\s\S]*?)(\n---(?:\n|$))/)
  if (fmMatch) {
    frontmatter = fmMatch[1] + convertFrontmatter(fmMatch[2]) + fmMatch[3]
    body = normalized.slice(fmMatch[0].length)
  }

  // Process line by line while respecting fenced code blocks and import/export statements
  const lines = body.split('\n')
  let inFence = false
  let fenceChar = ''
  let fenceLen = 0

  const convertedLines = lines.map(line => {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fenceMatch) {
      const marker = fenceMatch[1]
      if (!inFence) {
        inFence = true
        fenceChar = marker[0]
        fenceLen = marker.length
      } else if (marker[0] === fenceChar && marker.length >= fenceLen) {
        inFence = false
      }
      return line
    }

    if (inFence) return line

    // Preserve ESM import/export lines verbatim
    if (/^\s*(import|export)\s+/.test(line)) {
      return line
    }

    return convertTextWithInlineCodeAndTags(line)
  })

  return frontmatter + convertedLines.join('\n')
}

async function walkAndSync(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true })
  const entries = fs.readdirSync(srcDir, { withFileTypes: true })
  let mdxCount = 0
  let metaCount = 0

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name)
    const destPath = path.join(destDir, entry.name)

    if (entry.isDirectory()) {
      const sub = await walkAndSync(srcPath, destPath)
      mdxCount += sub.mdxCount
      metaCount += sub.metaCount
    } else if (entry.name === '_meta.js') {
      const mod = await import(`${pathToFileURL(srcPath).href}?t=${Date.now()}`)
      const converted = convertMetaRecord(mod.default ?? {})
      const output = `export default ${JSON.stringify(converted, null, 2)}\n`
      fs.writeFileSync(destPath, output, 'utf8')
      metaCount++
    } else if (/\.mdx?$/.test(entry.name)) {
      const content = fs.readFileSync(srcPath, 'utf8')
      fs.writeFileSync(destPath, convertMdx(content), 'utf8')
      mdxCount++
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }

  return { mdxCount, metaCount }
}

async function main() {
  if (!fs.existsSync(SRC_DIR)) {
    throw new Error(`Source directory not found: ${SRC_DIR}`)
  }
  fs.rmSync(DEST_DIR, { recursive: true, force: true })
  const { mdxCount, metaCount } = await walkAndSync(SRC_DIR, DEST_DIR)
  console.log(
    `[sync-zh-hk] Generated content/zh-HK from content/zh: ${mdxCount} MDX files, ${metaCount} _meta.js files.`
  )
}

main()
