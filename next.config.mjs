import nextra from 'nextra'

const withNextra = nextra({
  staticImage: true,
  defaultShowCopyCode: true,
  search: {
    codeblocks: false
  }
})

export default withNextra({
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'zh'
  },
  turbopack: {
    root: import.meta.dirname,
    resolveAlias: {
      'next-mdx-import-source-file': './mdx-components.jsx'
    }
  }
})
