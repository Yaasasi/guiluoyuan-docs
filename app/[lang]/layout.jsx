import Script from 'next/script'
import { Footer, LastUpdated, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import Logo from '@/components/logo'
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

export default async function RootLayout({ children, params }) {
  const { lang } = await params
  const isZh = lang === 'zh'
  const pageMap = await getPageMap(`/${lang}`)
  const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID

  const navbar = <Navbar logo={<Logo />} logoLink={`/${lang}`} />
  const footer = (
    <Footer>
      Copyright © Ourmoe Creativity Team 2018-{new Date().getFullYear()}
    </Footer>
  )
  const search = (
    <Search
      placeholder={isZh ? '搜索文档…' : 'Search documentation…'}
      emptyResult={isZh ? '未找到相关结果。' : 'No results found.'}
      errorText={isZh ? '加载搜索索引失败。' : 'Failed to load search index.'}
      loading={isZh ? '加载中…' : 'Loading…'}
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
          navbar={navbar}
          footer={footer}
          search={search}
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/Yaasasi/guiluoyuan-docs/tree/1.0"
          editLink={isZh ? '前往 GitHub 编辑此页' : 'Edit this page on GitHub'}
          feedback={{ content: null }}
          navigation={false}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          toc={{
            float: true,
            title: isZh ? '本页目录' : 'On This Page',
            backToTop: isZh ? '返回顶部' : 'Scroll to top'
          }}
          i18n={[
            { locale: 'en', name: 'English' },
            { locale: 'zh', name: '简体中文' }
          ]}
          lastUpdated={
            <LastUpdated>{isZh ? '最后更新于' : 'Last updated on'}</LastUpdated>
          }
          themeSwitch={
            isZh
              ? { dark: '深色', light: '浅色', system: '跟随系统' }
              : { dark: 'Dark', light: 'Light', system: 'System' }
          }
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
