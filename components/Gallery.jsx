'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery'

const UI_COPY = {
  zh: {
    empty: '该分类下暂无图片。'
  },
  'zh-HK': {
    empty: '該分類下暫無圖片。'
  },
  en: {
    empty: 'No images in this category yet.'
  }
}

function getLocale(pathname) {
  if (pathname?.startsWith('/zh-HK')) return 'zh-HK'
  if (pathname?.startsWith('/en')) return 'en'
  return 'zh'
}

function getText(value, locale) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[locale] ?? value.zh ?? value.en ?? ''
}

export function Gallery() {
  const pathname = usePathname()
  const locale = getLocale(pathname)
  const ui = UI_COPY[locale]

  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedIndex, setSelectedIndex] = useState(null)
  const dialogRef = useRef(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter(item => item.category === activeCategory)
  }, [activeCategory])

  const categoryCounts = useMemo(() => {
    const counts = { all: GALLERY_ITEMS.length }
    for (const item of GALLERY_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const currentItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (currentItem && !dialog.open) {
      dialog.showModal()
    } else if (!currentItem && dialog.open) {
      dialog.close()
    }
  }, [currentItem])

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = e => {
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(i =>
          i === null ? null : (i - 1 + filteredItems.length) % filteredItems.length
        )
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex(i =>
          i === null ? null : (i + 1) % filteredItems.length
        )
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, filteredItems.length])

  const handleClose = () => {
    setSelectedIndex(null)
  }

  const handleImageClick = e => {
    if (filteredItems.length <= 1) return
    const rect = e.currentTarget.getBoundingClientRect()
    const isLeftHalf = e.clientX - rect.left < rect.width / 2
    setSelectedIndex(i =>
      i === null
        ? null
        : isLeftHalf
          ? (i - 1 + filteredItems.length) % filteredItems.length
          : (i + 1) % filteredItems.length
    )
  }

  return (
    <div className="gallery-container">
      {/* 分类筛选 */}
      <div className="gallery-filters" role="tablist">
        {GALLERY_CATEGORIES.map(cat => {
          const count = categoryCounts[cat.id] || 0
          if (cat.id !== 'all' && count === 0) return null
          const active = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`gallery-filter-btn${active ? ' is-active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id)
                setSelectedIndex(null)
              }}
            >
              <span>{getText(cat.label, locale)}</span>
              <span className="gallery-filter-count">{count}</span>
            </button>
          )
        })}
      </div>

      {/* 图片网格 */}
      {filteredItems.length === 0 ? (
        <p className="gallery-empty">{ui.empty}</p>
      ) : (
        <div className="gallery-grid">
          {filteredItems.map((item, idx) => {
            const title = getText(item.title, locale)
            const desc = getText(item.description, locale)
            return (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setSelectedIndex(idx)}
                aria-label={title}
              >
                <div className="gallery-card-media">
                  <img src={item.src} alt={title} loading="lazy" decoding="async" />
                </div>
                <div className="gallery-card-meta">
                  <div className="gallery-card-title">{title}</div>
                  <div className="gallery-card-sub">
                    {item.date && <span>{item.date}</span>}
                    {item.date && item.author && <span>·</span>}
                    {item.author && <span>{item.author}</span>}
                  </div>
                  {desc && <p className="gallery-card-desc">{desc}</p>}
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* 极简灯箱预览：无黑边、无遮挡按钮，点击遮罩/Esc 关闭，键盘 ←/→ 或点击图片切换 */}
      {currentItem && (
        <dialog
          ref={dialogRef}
          className="gallery-lightbox"
          onClick={e => {
            if (e.target === dialogRef.current) handleClose()
          }}
          onCancel={e => {
            e.preventDefault()
            handleClose()
          }}
        >
          <div className="gallery-lightbox-shell">
            <img
              src={currentItem.src}
              alt={getText(currentItem.title, locale)}
              className="gallery-lightbox-img"
              onClick={handleImageClick}
            />
            <div className="gallery-lightbox-caption">
              <div className="gallery-lightbox-text">
                <h3 className="gallery-lightbox-title">
                  {getText(currentItem.title, locale)}
                </h3>
                {getText(currentItem.description, locale) && (
                  <p className="gallery-lightbox-desc">
                    {getText(currentItem.description, locale)}
                  </p>
                )}
              </div>
              <span className="gallery-lightbox-counter">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </dialog>
      )}
    </div>
  )
}
