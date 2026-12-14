import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const GLYPHS = ['.', ':', '0', '1', '2', '4', '7', '8']

/**
 * #1 Dot Matrix Reveal: Renders the hero graphic first as a monospace character
 * matrix with a climbing scanline, then reveals the crisp image top-down.
 */
export default function DotMatrixReveal({ src, triggerKey = 0 }) {
  const canvasRef = useRef(null)
  const reduce = usePrefersReducedMotion()
  const [done, setDone] = useState(reduce)

  useEffect(() => {
    if (reduce) {
      setDone(true)
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let cancelled = false
    setDone(false)

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = src

    img.onload = () => {
      if (cancelled) return
      const parent = canvas.parentElement
      if (!parent) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = parent.clientWidth || 380
      const h = parent.clientHeight || 475
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Sample image luminance into an offscreen grid matching cell size
      const cellW = 10
      const cellH = 12
      const cols = Math.ceil(w / cellW)
      const rows = Math.ceil(h / cellH)

      const off = document.createElement('canvas')
      off.width = cols
      off.height = rows
      const offCtx = off.getContext('2d')
      offCtx.drawImage(img, 0, 0, cols, rows)
      const pixels = offCtx.getImageData(0, 0, cols, rows).data

      const start = performance.now()
      const scanDuration = 850
      const revealDuration = 900
      const totalDuration = scanDuration + revealDuration

      ctx.font = `600 ${cellH - 2}px "JetBrains Mono", ui-monospace, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const render = (now) => {
        if (cancelled) return
        const elapsed = now - start

        ctx.clearRect(0, 0, w, h)

        if (elapsed >= totalDuration) {
          setDone(true)
          return
        }

        // Phase 1: Scanline climbs bottom -> top; Phase 2: Real image reveals top -> bottom
        const scanProgress = Math.min(1, elapsed / scanDuration)
        const revealProgress =
          elapsed > scanDuration ? Math.min(1, (elapsed - scanDuration) / revealDuration) : 0

        const scanRow = rows * (1 - scanProgress)
        const revealRow = rows * revealProgress

        // Dark backdrop matching --bg (#09090b)
        ctx.fillStyle = '#09090b'
        ctx.fillRect(0, revealRow * cellH, w, h - revealRow * cellH)

        for (let r = 0; r < rows; r++) {
          if (r < revealRow) continue // Already revealed to real image underneath

          for (let c = 0; c < cols; c++) {
            const idx = (r * cols + c) * 4
            const lum = (0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2]) / 255
            if (lum < 0.06 && r < scanRow) continue

            const distToScan = Math.abs(r - scanRow)
            const isScanBand = elapsed < scanDuration && distToScan < 3.5

            const glyphIdx = Math.min(
              GLYPHS.length - 1,
              Math.floor(lum * (GLYPHS.length - 1))
            )
            const glyph = isScanBand
              ? GLYPHS[Math.floor((now * 0.03 + c * 3 + r) % GLYPHS.length)]
              : GLYPHS[glyphIdx]

            if (isScanBand) {
              ctx.fillStyle = c % 4 === 0 ? '#e59866' : '#818cf8'
            } else if (r >= scanRow) {
              const alpha = Math.max(0.2, Math.min(0.92, lum * 1.15))
              ctx.fillStyle = `rgba(129, 140, 248, ${alpha})`
            } else {
              ctx.fillStyle = 'rgba(161, 161, 170, 0.16)'
            }

            ctx.fillText(glyph, c * cellW + cellW * 0.5, r * cellH + cellH * 0.5)
          }
        }

        // Rim glow on the reveal frontier
        if (revealProgress > 0 && revealProgress < 1) {
          const y = revealRow * cellH
          const grad = ctx.createLinearGradient(0, y - 10, 0, y + 10)
          grad.addColorStop(0, 'transparent')
          grad.addColorStop(0.5, 'rgba(94, 106, 210, 0.7)')
          grad.addColorStop(1, 'transparent')
          ctx.fillStyle = grad
          ctx.fillRect(0, y - 10, w, 20)
        }

        rafId = requestAnimationFrame(render)
      }

      rafId = requestAnimationFrame(render)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [src, triggerKey, reduce])

  if (reduce || done) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
        borderRadius: 'inherit',
      }}
    />
  )
}
