'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const COPY = {
  zh: {
    loading: '正在从爱发电获取赞助名单…',
    notConfigured:
      '尚未配置爱发电 API 凭据（请在环境变量中设置 AFDIAN_USER_ID 与 AFDIAN_TOKEN）。',
    error: '暂时无法获取赞助名单，请稍后再试。',
    empty: '暂无赞助记录。'
  },
  'zh-HK': {
    loading: '正在從愛發電獲取贊助名單…',
    notConfigured:
      '尚未設定愛發電 API 憑據（請在環境變數中設定 AFDIAN_USER_ID 與 AFDIAN_TOKEN）。',
    error: '暫時無法獲取贊助名單，請稍後再試。',
    empty: '暫無贊助記錄。'
  },
  en: {
    loading: 'Loading sponsors from Afdian…',
    notConfigured:
      'Afdian API credentials are not configured yet (set AFDIAN_USER_ID and AFDIAN_TOKEN in environment variables).',
    error: 'Unable to load the sponsor list right now. Please try again later.',
    empty: 'No sponsors found yet.'
  }
}

function getLocale(pathname) {
  if (pathname?.startsWith('/zh-HK')) return 'zh-HK'
  if (pathname?.startsWith('/en')) return 'en'
  return 'zh'
}

export function AfdianSponsors() {
  const pathname = usePathname()
  const t = COPY[getLocale(pathname)]
  const [state, setState] = useState({
    status: 'loading',
    sponsors: [],
    total: 0
  })

  useEffect(() => {
    let active = true

    fetch('/api/sponsors')
      .then(async res => {
        const data = await res.json()
        if (!active) return
        if (!res.ok) {
          setState({ status: 'error', sponsors: [], total: 0 })
          return
        }
        if (data?.configured === false) {
          setState({ status: 'not_configured', sponsors: [], total: 0 })
          return
        }
        const list = Array.isArray(data?.sponsors) ? data.sponsors : []
        if (list.length === 0) {
          setState({ status: 'empty', sponsors: [], total: 0 })
          return
        }
        setState({
          status: 'ready',
          sponsors: list,
          total: Number(data?.total) || list.length
        })
      })
      .catch(() => {
        if (!active) return
        setState({ status: 'error', sponsors: [], total: 0 })
      })

    return () => {
      active = false
    }
  }, [])

  if (state.status === 'loading') {
    return (
      <p style={{ marginTop: '1.5rem', opacity: 0.75 }}>{t.loading}</p>
    )
  }

  if (state.status === 'not_configured') {
    return (
      <p style={{ marginTop: '1.5rem', opacity: 0.85 }}>{t.notConfigured}</p>
    )
  }

  if (state.status === 'error') {
    return (
      <p style={{ marginTop: '1.5rem', opacity: 0.85 }}>{t.error}</p>
    )
  }

  if (state.status === 'empty') {
    return (
      <p style={{ marginTop: '1.5rem', opacity: 0.75 }}>{t.empty}</p>
    )
  }

  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '0.875rem'
        }}
      >
        {state.sponsors.map(sponsor => {
          const displayName = sponsor.name || sponsor.id
          return (
            <div
              key={sponsor.id || displayName}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 0.9rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(128, 128, 128, 0.22)',
                background: 'rgba(128, 128, 128, 0.05)'
              }}
            >
              {sponsor.avatar ? (
                <img
                  src={sponsor.avatar}
                  alt={displayName}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '9999px',
                    objectFit: 'cover',
                    flexShrink: 0
                  }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '9999px',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                    background: 'rgba(128, 128, 128, 0.18)',
                    flexShrink: 0
                  }}
                >
                  {displayName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <span
                title={displayName}
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {displayName}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
