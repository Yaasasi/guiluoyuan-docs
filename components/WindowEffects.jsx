'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'

const STORAGE_KEY = 'ourmoe-window-effect'
const VALID_EFFECTS = ['off', 'snow', 'sakura']

const COPY = {
  zh: {
    ariaLabel: '切换窗口特效',
    off: '关闭特效',
    snow: '落雪',
    sakura: '落樱'
  },
  'zh-HK': {
    ariaLabel: '切換視窗特效',
    off: '關閉特效',
    snow: '落雪',
    sakura: '落櫻'
  },
  en: {
    ariaLabel: 'Toggle window effect',
    off: 'Off',
    snow: 'Snow',
    sakura: 'Sakura'
  }
}

function getLocale(pathname) {
  if (pathname?.startsWith('/zh-HK')) return 'zh-HK'
  if (pathname?.startsWith('/en')) return 'en'
  return 'zh'
}

function EffectIcon({ effect }) {
  if (effect === 'snow') {
    return (
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
        <path d="m10 4 2 2 2-2M10 20l2-2 2 2M4 10l2 2-2 2M20 10l-2 2 2 2" />
      </svg>
    )
  }

  if (effect === 'sakura') {
    return (
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 12c-1.8-2.4-2.2-5.4-1.1-7.4L12 6.2l1.1-1.6c1.1 2 .7 5-1.1 7.4Z" />
        <path d="M12 12c1.7-2.5 4.4-3.8 6.7-3.4l-1.2 1.6 1.9.6c-1.6 1.7-4.5 2.2-7.4 1.2Z" />
        <path d="M12 12c2.9.9 5 3.1 5.3 5.4l-1.9-.6.1 2c-2-.9-3.4-3.6-3.5-6.8Z" />
        <path d="M12 12c-.1 3.2-1.5 5.9-3.5 6.8l.1-2-1.9.6C7 15.1 9.1 12.9 12 12Z" />
        <path d="M12 12c-2.9 1-5.8.5-7.4-1.2l1.9-.6-1.2-1.6C7.6 8.2 10.3 9.5 12 12Z" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6.5 6.5l11 11" />
    </svg>
  )
}

function createParticle(effect, width, height, randomY = false) {
  const x = Math.random() * width
  const y = randomY ? Math.random() * height : -20 - Math.random() * 40

  if (effect === 'snow') {
    const isCrystal = Math.random() > 0.62
    const depth = isCrystal ? 0.65 + Math.random() * 0.35 : 0.25 + Math.random() * 0.55

    return {
      x,
      y,
      isCrystal,
      r: isCrystal ? 4.2 + Math.random() * 4.2 : 1.4 + Math.random() * 2.8,
      vy: 18 + depth * 48,
      vx: (Math.random() - 0.5) * 16 + 6 * depth,
      swayAmp: 10 + Math.random() * 22,
      swayFreq: 0.55 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.9,
      alpha: 0.35 + depth * 0.55
    }
  }

  // sakura
  const depth = 0.4 + Math.random() * 0.6
  const palettes = [
    ['#ff8fab', '#ffe5ec'],
    ['#ffa6c1', '#fff0f5'],
    ['#f7a8b8', '#fde4ec'],
    ['#ffb7c5', '#ffffff']
  ]
  const [innerColor, outerColor] = palettes[Math.floor(Math.random() * palettes.length)]
  return {
    x,
    y,
    r: 4.5 + depth * 6.5,
    vy: 20 + depth * 38,
    vx: 14 + depth * 28,
    swayAmp: 18 + Math.random() * 28,
    swayFreq: 0.55 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 1.9,
    flip: Math.random() * Math.PI * 2,
    flipSpeed: 0.95 + Math.random() * 1.5,
    innerColor,
    outerColor,
    alpha: 0.55 + depth * 0.4
  }
}

function EffectCanvas({ effect }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (effect === 'off') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const isMobile = width < 768
    const count = effect === 'snow' ? (isMobile ? 34 : 64) : isMobile ? 20 : 36
    const particles = Array.from({ length: count }, () =>
      createParticle(effect, width, height, true)
    )

    let rafId = 0
    let lastTime = performance.now()
    let elapsed = 0
    let paused = document.hidden

    const onVisibilityChange = () => {
      paused = document.hidden
      if (!paused) lastTime = performance.now()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const render = now => {
      rafId = requestAnimationFrame(render)
      if (paused) return

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      elapsed += dt

      const isDark = document.documentElement.classList.contains('dark')
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (effect === 'snow') {
          p.y += p.vy * dt
          p.x += (p.vx + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp) * dt
          p.rot += p.rotSpeed * dt

          if (p.y > height + 20) {
            particles[i] = createParticle('snow', width, height, false)
            continue
          }
          if (p.x < -24) p.x = width + 24
          if (p.x > width + 24) p.x = -24

          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.globalAlpha = p.alpha

          if (p.isCrystal) {
            ctx.rotate(p.rot)
            ctx.strokeStyle = isDark ? '#f8fafc' : '#94a3b8'
            ctx.lineWidth = Math.max(0.8, p.r * 0.14)
            ctx.lineCap = 'round'
            if (isDark) {
              ctx.shadowColor = 'rgba(224, 242, 254, 0.75)'
              ctx.shadowBlur = p.r * 0.9
            }
            for (let b = 0; b < 6; b++) {
              ctx.save()
              ctx.rotate((b * Math.PI) / 3)
              ctx.beginPath()
              ctx.moveTo(0, 0)
              ctx.lineTo(0, -p.r)
              ctx.moveTo(0, -p.r * 0.52)
              ctx.lineTo(-p.r * 0.28, -p.r * 0.78)
              ctx.moveTo(0, -p.r * 0.52)
              ctx.lineTo(p.r * 0.28, -p.r * 0.78)
              ctx.stroke()
              ctx.restore()
            }
          } else {
            const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r * 1.45)
            if (isDark) {
              grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
              grad.addColorStop(0.55, 'rgba(224, 242, 254, 0.55)')
              grad.addColorStop(1, 'rgba(224, 242, 254, 0)')
            } else {
              grad.addColorStop(0, 'rgba(148, 163, 184, 0.75)')
              grad.addColorStop(0.55, 'rgba(191, 219, 254, 0.45)')
              grad.addColorStop(1, 'rgba(191, 219, 254, 0)')
            }
            ctx.fillStyle = grad
            ctx.beginPath()
            ctx.arc(0, 0, p.r * 1.45, 0, Math.PI * 2)
            ctx.fill()
          }

          ctx.restore()
        } else {
          // sakura
          p.y += p.vy * dt
          p.x += (p.vx + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp) * dt
          p.rot += p.rotSpeed * dt
          p.flip += p.flipSpeed * dt

          if (p.y > height + 28 || p.x > width + 40) {
            particles[i] = createParticle('sakura', width, height, false)
            particles[i].x = Math.random() * width * 1.15 - width * 0.15
            continue
          }

          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.scale(Math.cos(p.flip) * 0.65 + 0.35, 1)
          ctx.globalAlpha = p.alpha

          const s = p.r
          const grad = ctx.createLinearGradient(0, s * 0.85, 0, -s * 0.85)
          grad.addColorStop(0, p.innerColor)
          grad.addColorStop(1, p.outerColor)

          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.moveTo(0, s * 0.9)
          ctx.bezierCurveTo(-s * 0.95, s * 0.4, -s * 0.9, -s * 0.85, -s * 0.28, -s * 0.72)
          ctx.lineTo(0, -s * 0.32)
          ctx.lineTo(s * 0.28, -s * 0.72)
          ctx.bezierCurveTo(s * 0.9, -s * 0.85, s * 0.95, s * 0.4, 0, s * 0.9)
          ctx.closePath()
          ctx.fill()

          ctx.strokeStyle = isDark
            ? 'rgba(255, 240, 245, 0.38)'
            : 'rgba(244, 114, 182, 0.32)'
          ctx.lineWidth = Math.max(0.55, s * 0.06)
          ctx.stroke()

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)'
          ctx.lineWidth = Math.max(0.5, s * 0.05)
          ctx.beginPath()
          ctx.moveTo(0, s * 0.62)
          ctx.lineTo(0, -s * 0.05)
          ctx.stroke()

          ctx.restore()
        }
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [effect])

  if (effect === 'off') return null

  return <canvas ref={canvasRef} className="window-effect-canvas" aria-hidden="true" />
}

function EffectSwitchControl({ effect, onChange, labels }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = e => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKeyDown = e => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="effect-switch-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`effect-switch-btn${effect !== 'off' ? ' is-active' : ''}`}
        aria-label={labels.ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={`${labels.ariaLabel}: ${labels[effect]}`}
        onClick={() => setOpen(v => !v)}
      >
        <EffectIcon effect={effect} />
      </button>
      {open && (
        <ul className="effect-switch-menu" role="listbox" aria-label={labels.ariaLabel}>
          {VALID_EFFECTS.map(mode => {
            const active = mode === effect
            return (
              <li key={mode} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`effect-switch-option${active ? ' is-active' : ''}`}
                  onClick={() => {
                    onChange(mode)
                    setOpen(false)
                  }}
                >
                  <EffectIcon effect={mode} />
                  <span>{labels[mode]}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export function WindowEffects() {
  const pathname = usePathname()
  const labels = COPY[getLocale(pathname)]
  const [effect, setEffect] = useState('off')
  const [mounts, setMounts] = useState([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && VALID_EFFECTS.includes(saved)) {
        setEffect(saved)
      } else if (saved) {
        localStorage.setItem(STORAGE_KEY, 'snow')
        setEffect('snow')
      } else if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        setEffect('off')
      } else {
        setEffect('snow')
      }
    } catch {
      setEffect('snow')
    }
  }, [])

  const handleChange = next => {
    setEffect(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }

  // 检测可见的侧边栏底部容器（仅桌面端文档/子页面可见，首页无侧边栏）
  useEffect(() => {
    const syncMounts = () => {
      const footers = Array.from(document.querySelectorAll('.nextra-sidebar-footer')).filter(
        el => el.getClientRects().length > 0
      )
      const nodes = []

      for (const footer of footers) {
        let slot = footer.querySelector('.effect-switch-slot')
        if (!slot) {
          slot = document.createElement('div')
          slot.className = 'effect-switch-slot'
          const collapseBtn = footer.querySelector('button[aria-controls]')
          if (collapseBtn) {
            footer.insertBefore(slot, collapseBtn)
          } else {
            footer.appendChild(slot)
          }
        }
        nodes.push(slot)
      }

      setMounts(prev => {
        if (prev.length === nodes.length && prev.every((el, i) => el === nodes[i])) {
          return prev
        }
        return nodes
      })
    }

    syncMounts()
    const observer = new MutationObserver(syncMounts)
    observer.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('resize', syncMounts)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncMounts)
    }
  }, [pathname])

  const hasSidebarMount = mounts.length > 0

  return (
    <>
      <EffectCanvas effect={effect} />
      {hasSidebarMount ? (
        mounts.map((node, index) =>
          createPortal(
            <EffectSwitchControl
              key={index}
              effect={effect}
              onChange={handleChange}
              labels={labels}
            />,
            node
          )
        )
      ) : (
        <div className="effect-switch-floating">
          <EffectSwitchControl
            effect={effect}
            onChange={handleChange}
            labels={labels}
          />
        </div>
      )}
    </>
  )
}
