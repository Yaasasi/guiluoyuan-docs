import { NextResponse } from 'next/server'
import { proxy as nextraProxy } from 'nextra/locales'

const VALID_LOCALES = ['en', 'zh', 'zh-HK']
const VALID_LOCALE_SET = new Set(VALID_LOCALES)
const DEFAULT_LOCALE = 'zh'
const COOKIE_NAME = 'NEXT_LOCALE'

// 兼容旧版 /zh-TW 以及可能因历史脏 Cookie 导致的重复 /zh-TW/zh-TW/... 路径
const LEGACY_ZH_TW_RE = /^(?:\/zh-TW)+(\/|$)/

export function proxy(request) {
  const { pathname } = request.nextUrl
  const cookieLocale = request.cookies.get(COOKIE_NAME)?.value

  // 1. 将旧的 /zh-TW (或 /zh-TW/zh-TW/...) 平滑重定向到 /zh-HK 并覆写 Cookie
  if (LEGACY_ZH_TW_RE.test(pathname)) {
    const newPath = pathname.replace(LEGACY_ZH_TW_RE, '/zh-HK$1')
    const url = request.nextUrl.clone()
    url.pathname = newPath
    const response = NextResponse.redirect(url)
    response.cookies.set(COOKIE_NAME, 'zh-HK')
    return response
  }

  // 2. 若浏览器带有已失效的 NEXT_LOCALE Cookie（如 zh-TW），避免 Nextra 原生 proxy 死循环重定向
  if (cookieLocale && !VALID_LOCALE_SET.has(cookieLocale)) {
    const [, firstSegment] = pathname.split('/', 2)
    if (VALID_LOCALE_SET.has(firstSegment)) {
      const response = NextResponse.next()
      response.cookies.set(COOKIE_NAME, firstSegment)
      return response
    }
    const url = request.nextUrl.clone()
    url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`
    const response = NextResponse.redirect(url)
    response.cookies.set(COOKIE_NAME, DEFAULT_LOCALE)
    return response
  }

  // 3. 其余正常请求交给 Nextra 原生多语言 proxy 处理
  return nextraProxy(request)
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon\\.ico|favicon-16x16\\.png|favicon-32x32\\.png|apple-touch-icon\\.png|android-chrome-192x192\\.png|android-chrome-512x512\\.png|site\\.webmanifest|icons|images|fonts|_pagefind).*)'
  ]
}
