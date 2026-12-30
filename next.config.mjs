import path from 'node:path'
import { fileURLToPath } from 'node:url'
import nextra from 'nextra'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const withNextra = nextra({
  staticImage: true,
  defaultShowCopyCode: true,
  unstable_shouldAddLocaleToLinks: true,
  search: {
    codeblocks: false
  }
})

export default withNextra({
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'zh', 'zh-HK'],
    defaultLocale: 'zh'
  },
  turbopack: {
    root: __dirname,
    resolveAlias: {
      'next-mdx-import-source-file': './mdx-components.jsx'
    }
  },
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/images/gallery/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400'
          }
        ]
      }
    ]
  }
})
