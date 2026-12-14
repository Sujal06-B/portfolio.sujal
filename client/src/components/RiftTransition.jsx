import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function hash2D(c, r) {
  let h = (c * 374761393 + r * 668265263) ^ 0x5bf03635
  h = (h ^ (h >> 13)) * 1274126177
  return ((h ^ (h >> 16)) >>> 0) / 4294967295
}

/**
 * #5 Rift Transition: Scroll-driven 18px tile grid with 1px gaps that tears open
 * along a noisy signed-distance diagonal seam as the user scrolls into Projects.
 */
export default function RiftTransition() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (reduce) return
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let isVisible = false
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = wrap.clientWidth
      height = wrap.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      const rect = wrap.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // Progress 0 -> 1 as rift band travels through the viewport
      const raw = (vh - rect.top) / (vh + rect.height)
      const progress = Math.max(0, Math.min(1, raw))

      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      const tileBg = isLight ? '#eae8e2' : '#12151c'
      const cobalt = isLight ? '#2554d4' : '#4f7cff'
      const amber = isLight ? '#c25927' : '#e88b5a'

      ctx.clearRect(0, 0, width, height)

      const tile = 18
      const gap = 1
      const cols = Math.ceil(width / tile)
      const rows = Math.ceil(height / tile)

      // Rift opens from a thin crack into a wide tear in the middle of scroll
      const riftRadius = Math.sin(progress * Math.PI) * (rows * 0.62) + 0.8

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols
          const ny = r / rows

          // Bent spine across the band
          const spineY = 0.5 + Math.sin(nx * Math.PI * 2 + progress * 2.4) * 0.14
          const distTiles = Math.abs(ny - spineY) * rows

          // Low-frequency + per-tile deterministic noise
          const lfNoise = Math.sin(c * 0.28 + r * 0.19) * 1.4
          const tileNoise = (hash2D(c, r) - 0.5) * 2.2
          const d = distTiles + lfNoise + tileNoise

          if (d < riftRadius - 1.2) {
            // Inside torn-open void
            continue
          }

          if (d < riftRadius + 1.1) {
            // Energetic edge fringe
            const h = hash2D(c + 17, r + 31)
            ctx.fillStyle = h > 0.35 ? cobalt : amber
            ctx.globalAlpha = 0.72 + h * 0.28
          } else {
            ctx.fillStyle = tileBg
            ctx.globalAlpha = 0.92
          }

          ctx.fillRect(c * tile, r * tile, tile - gap, tile - gap)
        }
      }
      ctx.globalAlpha = 1
    }

    const onScroll = () => {
      if (!isVisible) return
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible) draw()
      },
      { threshold: 0.01 }
    )

    resize()
    observer.observe(wrap)
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reduce])

  if (reduce) {
    return <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} aria-hidden="true" />
  }

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: '96px',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  )
}
