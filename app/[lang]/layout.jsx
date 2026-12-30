import Script from 'next/script'
import { Footer, LastUpdated, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import Logo from '@/components/logo'
import { WindowEffects } from '@/components/WindowEffects'
import { NoticeDialog } from '@/components/NoticeDialog'
import 'nextra-theme-docs/style.css'
import '../style.css'

export const metadata = {
  description: 'Ourmoe',
  appleWebApp: {
    title: 'Ourmoe'
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' }
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }]
  },
  other: {
    'msapplication-TileColor': '#ffffff'
  }
}

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1
}

const UI_TEXT = {
  en: {
    banner:
      '🎉 Every passion, in time, finds its home. 🎉\nMay the new year shine bright, with light still within your gaze and warmth still in your heart;\nAcross every field of life and passion you explore, may you gather a landscape uniquely your own.',
    searchPlaceholder: 'Search documentation…',
    emptyResult: 'No results found.',
    errorText: 'Failed to load search index.',
    loading: 'Loading…',
    editLink: 'Edit this page on GitHub',
    tocTitle: 'On This Page',
    backToTop: 'Scroll to top',
    lastUpdated: 'Last updated on',
    themeSwitch: { dark: 'Dark', light: 'Light', system: 'System' },
    dialogTitle: 'Happy New Year',
    dialogConfirm: 'Got it',
    slogan: 'Every passion finds its home.'
  },
  zh: {
    banner:
      '🎉 万千热爱，皆有归落之处。🎉\n愿新岁常明，你眼眸之中依然有光、心间依旧满怀热忱；\n在生活与热爱的每一处原野上，都能收获属于自己的风景。',
    searchPlaceholder: '搜索文档…',
    emptyResult: '未找到相关结果。',
    errorText: '加载搜索索引失败。',
    loading: '加载中…',
    editLink: '前往 GitHub 编辑此页',
    tocTitle: '本页目录',
    backToTop: '返回顶部',
    lastUpdated: '最后更新于',
    themeSwitch: { dark: '深色', light: '浅色', system: '跟随系统' },
    dialogTitle: '新年快乐',
    dialogConfirm: '知道了',
    slogan: '万千热爱，皆有归落之处。'
  },
  'zh-HK': {
    banner:
      '🎉 萬千熱愛，皆有歸落之處。🎉\n願新歲常明，你眼眸之中依然有光、心間依舊滿懷熱忱；\n在生活與熱愛的每一處原野上，都能收穫屬於自己的風景。',
    searchPlaceholder: '搜尋文件…',
    emptyResult: '未找到相關結果。',
    errorText: '載入搜尋索引失敗。',
    loading: '載入中…',
    editLink: '前往 GitHub 編輯此頁',
    tocTitle: '本頁目錄',
    backToTop: '返回頂部',
    lastUpdated: '最後更新於',
    themeSwitch: { dark: '深色', light: '淺色', system: '跟隨系統' },
    dialogTitle: '新年快樂',
    dialogConfirm: '知道了',
    slogan: '萬千熱愛，皆有歸落之處。'
  }
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params
  const text = UI_TEXT[lang] ?? UI_TEXT.zh
  const pageMap = await getPageMap(`/${lang}`)
  const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID

  // const banner = <Banner storageKey="new-year-2027">{text.banner}</Banner>
  const navbar = <Navbar logo={<Logo />} logoLink={`/${lang}`} />
  const footer = (
    <Footer className="site-footer">
      <span>Copyright © Ourmoe Creativity Team 2018-{new Date().getFullYear()}</span>
      <span className="site-footer-slogan">{text.slogan}</span>
    </Footer>
  )
  const search = (
    <Search
      placeholder={text.searchPlaceholder}
      emptyResult={text.emptyResult}
      errorText={text.errorText}
      loading={text.loading}
    />
  )

  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning>
      <Head backgroundColor={{ light: '#ffffff', dark: '#111111' }}>
        <meta httpEquiv="Content-Language" content={lang} />
        <link rel="stylesheet" href="/fonts/975MaruSC/result.css" />
      </Head>
      <body>
        {analyticsId && (
          <>
            <Script
              strategy="lazyOnload"
              src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
            />
            <Script id="ga-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${analyticsId}');
              `}
            </Script>
          </>
        )}
        <Layout
          // banner={banner}
          navbar={navbar}
          footer={footer}
          search={search}
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/Yaasasi/guiluoyuan-docs/tree/1.0"
          editLink={text.editLink}
          feedback={{ content: null }}
          navigation={false}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          toc={{
            float: true,
            title: text.tocTitle,
            backToTop: text.backToTop
          }}
          i18n={[
            { locale: 'en', name: 'English' },
            { locale: 'zh', name: '简体中文' },
            { locale: 'zh-HK', name: '繁體中文' }
          ]}
          lastUpdated={<LastUpdated>{text.lastUpdated}</LastUpdated>}
          themeSwitch={text.themeSwitch}
        >
          {children}
        </Layout>
        <WindowEffects />
        <NoticeDialog
          storageKey="new-year-dialog-2027"
          title={text.dialogTitle}
          content={text.banner}
          confirmText={text.dialogConfirm}
        />
      </body>
    </html>
  )
}
