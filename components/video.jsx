'use client'

// Referenced from Vercel's SWR documentation website:
// https://github.com/vercel/swr-site/blob/13a748db1a3cca4d4aa4b1743bd4602b5d2c46eb/components/video.js
import { useCallback, useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

export default function Video({ src, caption, ratio }) {
  const [inViewRef, inView] = useInView({
    threshold: 1
  })
  const videoRef = useRef()

  const setRefs = useCallback(
    node => {
      videoRef.current = node
      inViewRef(node)
    },
    [inViewRef]
  )

  useEffect(() => {
    if (!videoRef.current) {
      return
    }

    if (inView) {
      videoRef.current.play()
    } else {
      videoRef.current.pause()
    }
  }, [inView])

  const handleClick = useCallback(() => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
    } else {
      videoRef.current.pause()
    }
  }, [])

  return (
    <div style={{ position: 'relative', margin: '2rem 1rem' }}>
      <div style={{ paddingBottom: ratio * 100 + '%' }} />
      <video
        style={{ position: 'absolute', top: 0, left: 0 }}
        loop
        muted
        autoPlay
        playsInline
        ref={setRefs}
        onClick={handleClick}
      >
        <source src={src} type="video/mp4" />
      </video>
      {caption && (
        <figcaption style={{ fontSize: '.9rem', textAlign: 'center' }}>
          {caption}
        </figcaption>
      )}
    </div>
  )
}
