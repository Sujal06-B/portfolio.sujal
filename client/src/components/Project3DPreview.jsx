import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei'

function HoverParticleAura({ hovered }) {
  const pointsRef = useRef(null)
  const exposureRef = useRef(0)

  const { basePositions, offsets, geometry } = useMemo(() => {
    const count = 160
    const base = new Float32Array(count * 3)
    const dir = new Float32Array(count * 3)
    const pos = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 1.05 + ((i * 7) % 13) * 0.025
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      base[i * 3] = x
      base[i * 3 + 1] = y
      base[i * 3 + 2] = z

      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z

      const scatter = 0.45 + ((i * 11) % 9) * 0.08
      dir[i * 3] = x * scatter
      dir[i * 3 + 1] = y * scatter
      dir[i * 3 + 2] = z * scatter
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return { basePositions: base, offsets: dir, geometry: geo }
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  useFrame((_, delta) => {
    const rate = hovered ? 7.5 : 3.5
    const target = hovered ? 1 : 0
    exposureRef.current += (target - exposureRef.current) * (1 - Math.exp(-rate * delta))

    const pts = pointsRef.current
    if (!pts) return
    pts.rotation.y += delta * (0.25 + exposureRef.current * 0.55)

    const attr = geometry.attributes.position
    const arr = attr.array
    const e = exposureRef.current
    for (let i = 0; i < arr.length; i++) {
      arr[i] = basePositions[i] + offsets[i] * e
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.042}
        color="#60a5fa"
        transparent
        opacity={hovered ? 0.85 : 0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function TopologyMesh({ type, hovered }) {
  const groupRef = useRef(null)

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (hovered ? 0.72 : 0.38)
    }
  })

  if (type === 'gitops') {
    return (
      <Float speed={2} floatIntensity={0.4}>
        <group ref={groupRef}>
          <mesh>
            <torusKnotGeometry args={[0.92, 0.24, 128, 24]} />
            <meshStandardMaterial
              color="#5e6ad2"
              roughness={0.22}
              metalness={0.75}
              emissive="#4c56b8"
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh scale={1.08}>
            <torusKnotGeometry args={[0.92, 0.24, 64, 12]} />
            <meshStandardMaterial color="#818cf8" wireframe transparent opacity={0.22} />
          </mesh>
        </group>
      </Float>
    )
  }

  if (type === 'vpc') {
    return (
      <Float speed={1.6} floatIntensity={0.35}>
        <group ref={groupRef} rotation={[0.35, 0.4, 0]}>
          {[-0.75, 0, 0.75].map((y, idx) => (
            <group key={y} position={[0, y, 0]}>
              <mesh>
                <boxGeometry args={[2.1, 0.14, 1.5]} />
                <meshStandardMaterial
                  color={idx === 0 ? '#e59866' : idx === 1 ? '#5e6ad2' : '#818cf8'}
                  transparent
                  opacity={0.78}
                  roughness={0.25}
                  metalness={0.5}
                />
              </mesh>
              <mesh>
                <boxGeometry args={[2.14, 0.16, 1.54]} />
                <meshStandardMaterial color="#fafafa" wireframe transparent opacity={0.2} />
              </mesh>
            </group>
          ))}
        </group>
      </Float>
    )
  }

  if (type === 'mlserving') {
    return (
      <Float speed={2.2} floatIntensity={0.45}>
        <group ref={groupRef}>
          <mesh>
            <sphereGeometry args={[1.05, 48, 48]} />
            <MeshDistortMaterial
              color="#5e6ad2"
              distort={0.35}
              speed={2.4}
              roughness={0.2}
              metalness={0.6}
              emissive="#3730a3"
              emissiveIntensity={0.45}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.55, 0.018, 12, 80]} />
            <meshStandardMaterial color="#e59866" emissive="#e59866" emissiveIntensity={1.1} />
          </mesh>
        </group>
      </Float>
    )
  }

  // observability
  return (
    <Float speed={1.8} floatIntensity={0.35}>
      <group ref={groupRef} rotation={[0.45, 0, 0]}>
        <mesh>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial color="#e59866" emissive="#e59866" emissiveIntensity={0.9} metalness={0.4} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.03, 16, 80]} />
          <meshStandardMaterial color="#818cf8" emissive="#5e6ad2" emissiveIntensity={0.7} />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0.5, 0]}>
          <torusGeometry args={[1.48, 0.022, 16, 90]} />
          <meshStandardMaterial color="#a1a1aa" transparent opacity={0.65} />
        </mesh>
      </group>
    </Float>
  )
}

export default function Project3DPreview({ type }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={{ width: '100%', height: '100%' }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 4.1], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={2} color="#ffffff" />
        <pointLight position={[-3, -2, 3]} intensity={1.5} color="#5e6ad2" />
        <pointLight position={[3, 2, -2]} intensity={1.1} color="#e59866" />
        <TopologyMesh type={type} hovered={hovered} />
        <HoverParticleAura hovered={hovered} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={hovered ? 1.4 : 0.8} />
      </Canvas>
    </div>
  )
}
