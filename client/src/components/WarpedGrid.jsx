import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * #9 Warped Grid: A hairline architectural lattice that bends subtly toward
 * the cursor like a gravity well, reinforcing a systems/infrastructure aesthetic.
 */
export default function WarpedGrid({ className = '' }) {
  const canvasRef = useRef(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let isVisible = true
    let width = 0
    let height = 0
    let dpr = 1

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const readThemeColors = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      return {
        line: isLight ? 'rgba(9, 9, 11, 0.045)' : 'rgba(255, 255, 255, 0.038)',
        accent: isLight ? 'rgba(67, 56, 202, 0.14)' : 'rgba(94, 106, 210, 0.18)',
      }
    }

    const warpPoint = (x, y, px, py, radius, strength) => {
      if (!pointer.active) return [x, y]
      const dx = x - px
      const dy = y - py
      const dist = Math.hypot(dx, dy)
      if (dist >= radius || dist < 0.001) return [x, y]
      const falloff = Math.pow(1 - dist / radius, 2.2)
      const pull = falloff * strength
      return [x - (dx / dist) * pull * 28, y - (dy / dist) * pull * 28]
    }

    const draw = (time = 0) => {
      if (!isVisible) return

      // Smooth pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.12
      pointer.y += (pointer.ty - pointer.y) * 0.12

      ctx.clearRect(0, 0, width, height)
      const colors = readThemeColors()

      // Lattice cell size ~ 1/28 of viewport width (clamped for crispness)
      const cell = Math.max(36, Math.min(64, Math.round(width / 28)))
      const cols = Math.ceil(width / cell) + 1
      const rows = Math.ceil(height / cell) + 1
      const radius = Math.min(260, width * 0.28)
      const pulse = reduce ? 0 : Math.sin(time * 0.0012) * 0.12 + 0.88

      ctx.lineWidth = 1
      ctx.strokeStyle = colors.line

      // Vertical warped lines
      for (let c = 0; c <= cols; c++) {
        const baseX = c * cell
        ctx.beginPath()
        for (let r = 0; r <= rows; r++) {
          const baseY = r * cell
          const [wx, wy] = reduce
            ? [baseX, baseY]
            : warpPoint(baseX, baseY, pointer.x, pointer.y, radius, pulse)
          if (r === 0) ctx.moveTo(wx, wy)
          else ctx.lineTo(wx, wy)
        }
        ctx.stroke()
      }

      // Horizontal warped lines
      for (let r = 0; r <= rows; r++) {
        const baseY = r * cell
        ctx.beginPath()
        for (let c = 0; c <= cols; c++) {
          const baseX = c * cell
          const [wx, wy] = reduce
            ? [baseX, baseY]
            : warpPoint(baseX, baseY, pointer.x, pointer.y, radius, pulse)
          if (c === 0) ctx.moveTo(wx, wy)
          else ctx.lineTo(wx, wy)
        }
        ctx.stroke()
      }

      // Subtle gravity-well highlight around pointer
      if (!reduce && pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius * 0.85)
        grad.addColorStop(0, colors.accent)
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.fillRect(
          pointer.x - radius,
          pointer.y - radius,
          radius * 2,
          radius * 2
        )
      }

      if (!reduce) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - rect.left
      pointer.ty = e.clientY - rect.top
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !reduce) {
          cancelAnimationFrame(rafId)
          rafId = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.01 }
    )

    resize()
    observer.observe(canvas)
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })

    if (reduce) {
      draw(0)
    } else {
      rafId = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [reduce])

  return (
    <canvas
      ref={canvasRef}
      className={`warped-grid-canvas ${className}`}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 65%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 65%, transparent 100%)',
      }}
    />
  )
}
