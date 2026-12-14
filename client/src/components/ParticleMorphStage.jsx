import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './ParticleMorphStage.css'

const COUNT = 1500

const SHAPES = [
  { id: 'gitops-cicd', label: '01 · GitOps Pipeline', subtitle: 'Continuous Delivery Torus Loop' },
  { id: 'aws-vpc-iac', label: '02 · 3-Tier AWS VPC', subtitle: 'Multi-AZ Subnet Stack' },
  { id: 'rice-guard-ai', label: '03 · Rice Guard AI', subtitle: 'Ensemble Neural Sphere' },
  { id: 'k8s-observability', label: '04 · K8s Telemetry', subtitle: 'Concentric Metrics Rings' },
  { id: 'hospitality-web', label: '05 · Web Architecture', subtitle: 'Hyperbolic Edge Mesh' },
]

function generateTargets(shapeId) {
  const arr = new Float32Array(COUNT * 3)
  for (let i = 0; i < COUNT; i++) {
    const t = i / COUNT
    const phi = Math.acos(1 - 2 * t)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    let x = 0
    let y = 0
    let z = 0

    if (shapeId === 'gitops-cicd') {
      // Torus knot (p=2, q=3)
      const u = t * Math.PI * 2 * 3
      const r = 1.05 + 0.38 * Math.cos(3 * u)
      x = r * Math.cos(2 * u)
      y = r * Math.sin(2 * u)
      z = 0.48 * Math.sin(3 * u)
    } else if (shapeId === 'aws-vpc-iac') {
      // 3-tier stacked layers (Public / App / Data)
      const tier = i % 3
      const tierY = (tier - 1) * 0.72
      const gx = ((i * 7) % 25) / 24 - 0.5
      const gz = (Math.floor((i % 625) / 25) / 24) - 0.5
      x = gx * 2.2
      y = tierY + (Math.sin(gx * 6) * 0.06)
      z = gz * 1.6
    } else if (shapeId === 'rice-guard-ai') {
      // Fibonacci sphere with subtle neural ripples
      const r = 1.25 + 0.12 * Math.sin(phi * 6) * Math.cos(theta * 4)
      x = r * Math.sin(phi) * Math.cos(theta)
      y = r * Math.cos(phi)
      z = r * Math.sin(phi) * Math.sin(theta)
    } else if (shapeId === 'k8s-observability') {
      // Dual concentric tilted telemetry rings + core
      if (i < COUNT * 0.2) {
        const r = 0.42
        x = r * Math.sin(phi) * Math.cos(theta)
        y = r * Math.cos(phi)
        z = r * Math.sin(phi) * Math.sin(theta)
      } else {
        const ring = i % 2 === 0 ? 1.05 : 1.5
        const a = t * Math.PI * 2 * 13
        const spread = ((i % 7) - 3) * 0.03
        x = (ring + spread) * Math.cos(a)
        y = (ring + spread) * Math.sin(a) * (i % 2 === 0 ? 0.55 : -0.45)
        z = (ring + spread) * Math.sin(a) * 0.85
      }
    } else {
      // Hyperbolic saddle mesh
      const side = Math.ceil(Math.sqrt(COUNT))
      const u = ((i % side) / side - 0.5) * 2.4
      const v = (Math.floor(i / side) / side - 0.5) * 2.4
      x = u
      z = v
      y = (u * u - v * v) * 0.45
    }

    arr[i * 3] = x
    arr[i * 3 + 1] = y
    arr[i * 3 + 2] = z
  }
  return arr
}

/**
 * #3 Particle Morph: Interactive Three.js lit-grain particle stage that bursts
 * and morphs between 3D infrastructure topologies for each project.
 */
export default function ParticleMorphStage() {
  const mountRef = useRef(null)
  const reduce = usePrefersReducedMotion()
  const [activeId, setActiveId] = useState(SHAPES[0].id)
  const targetRef = useRef(generateTargets(SHAPES[0].id))
  const burstRef = useRef(0)

  useEffect(() => {
    targetRef.current = generateTargets(activeId)
    burstRef.current = 1.0
  }, [activeId])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let rafId = 0
    let isVisible = true

    const width = container.clientWidth || 600
    const height = container.clientHeight || 260

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.35, 4.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const positions = new Float32Array(targetRef.current)
    const velocities = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6
    }

    const onResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    observer.observe(container)

    const cobalt = new THREE.Color('#4f7cff')
    const amber = new THREE.Color('#e88b5a')
    const bright = new THREE.Color('#f2f4f8')
    const shadow = new THREE.Color('#1d2c4d')
    const lightDir = new THREE.Vector3(0.6, 0.8, 0.5).normalize()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const posAttr = geo.getAttribute('position')
      const colAttr = geo.getAttribute('color')
      const target = targetRef.current
      const isBurst = burstRef.current > 0.02

      if (burstRef.current > 0) {
        for (let i = 0; i < COUNT; i++) {
          const i3 = i * 3
          const rx = Math.sin(i * 12.9898) * 0.09 * burstRef.current
          const ry = Math.cos(i * 78.233) * 0.09 * burstRef.current
          const rz = Math.sin(i * 45.164) * 0.09 * burstRef.current
          velocities[i3] += rx
          velocities[i3 + 1] += ry
          velocities[i3 + 2] += rz
        }
        burstRef.current *= 0.72
      }

      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3
        if (reduce) {
          positions[i3] = target[i3]
          positions[i3 + 1] = target[i3 + 1]
          positions[i3 + 2] = target[i3 + 2]
        } else {
          velocities[i3] = (velocities[i3] + (target[i3] - positions[i3]) * 0.085) * 0.78
          velocities[i3 + 1] = (velocities[i3 + 1] + (target[i3 + 1] - positions[i3 + 1]) * 0.085) * 0.78
          velocities[i3 + 2] = (velocities[i3 + 2] + (target[i3 + 2] - positions[i3 + 2]) * 0.085) * 0.78

          positions[i3] += velocities[i3]
          positions[i3 + 1] += velocities[i3 + 1]
          positions[i3 + 2] += velocities[i3 + 2]
        }

        // Lit-grain shading: directional dot product + velocity burst highlight
        const speed = Math.hypot(velocities[i3], velocities[i3 + 1], velocities[i3 + 2])
        const len = Math.hypot(positions[i3], positions[i3 + 1], positions[i3 + 2]) || 1
        const ndotl = Math.max(
          0,
          (positions[i3] * lightDir.x + positions[i3 + 1] * lightDir.y + positions[i3 + 2] * lightDir.z) / len
        )

        const base = i % 5 === 0 ? amber : cobalt
        const litR = shadow.r + (base.r - shadow.r) * (0.35 + ndotl * 0.65)
        const litG = shadow.g + (base.g - shadow.g) * (0.35 + ndotl * 0.65)
        const litB = shadow.b + (base.b - shadow.b) * (0.35 + ndotl * 0.65)

        const burstMix = isBurst ? Math.min(1, speed * 9) : Math.min(0.4, speed * 5)
        colors[i3] = litR + (bright.r - litR) * burstMix
        colors[i3 + 1] = litG + (bright.g - litG) * burstMix
        colors[i3 + 2] = litB + (bright.b - litB) * burstMix
      }

      posAttr.needsUpdate = true
      colAttr.needsUpdate = true

      if (!reduce) {
        points.rotation.y += 0.0035 + (pointer.x - points.rotation.y) * 0.02
        points.rotation.x += (pointer.y - points.rotation.x) * 0.03
      }

      renderer.render(scene, camera)
    }

    container.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [reduce])

  const activeShape = SHAPES.find((s) => s.id === activeId) || SHAPES[0]

  return (
    <div className="bezel-shell morph-stage-shell">
      <div className="bezel-core morph-stage">
        <div className="morph-stage__info">
          <span className="morph-stage__kicker">INTERACTIVE 3D TOPOLOGY MORPH</span>
          <h3 className="morph-stage__title">{activeShape.subtitle}</h3>
          <p className="morph-stage__desc">
            Select a system architecture below to burst and re-form the 3D particle topology.
          </p>
          <div className="morph-stage__pills" role="tablist" aria-label="3D architecture topologies">
            {SHAPES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === activeId}
                className={`morph-pill ${s.id === activeId ? 'is-active' : ''}`}
                onClick={() => setActiveId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div ref={mountRef} className="morph-stage__canvas" aria-label={`3D particle topology for ${activeShape.label}`} />
      </div>
    </div>
  )
}
