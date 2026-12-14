import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, OrbitControls, Sparkles } from '@react-three/drei'

function CoreCluster() {
  const outerRingRef = useRef(null)
  const midRingRef = useRef(null)
  const innerRingRef = useRef(null)
  const coreRef = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.15
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.22
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.08
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z -= delta * 0.32
      midRingRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.1
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += delta * 0.4
    }
  })

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.55}>
        {/* Central Cloud / Kernel Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.45}
            roughness={0.14}
            transmission={0.85}
            ior={1.45}
            chromaticAberration={0.04}
            color="#5e6ad2"
            attenuationColor="#818cf8"
            attenuationDistance={1.8}
          />
        </mesh>

        {/* Wireframe lattice shell around core */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#818cf8"
            wireframe
            transparent
            opacity={0.28}
            emissive="#5e6ad2"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>

      {/* Orbiting Pipeline Ring 1: CI/CD */}
      <group ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.85, 0.014, 16, 100]} />
          <meshStandardMaterial color="#818cf8" emissive="#5e6ad2" emissiveIntensity={0.9} />
        </mesh>
        <mesh position={[1.85, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#fafafa" emissive="#818cf8" emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[-1.85, 0, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#e59866" emissive="#e59866" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* Orbiting Pipeline Ring 2: Kubernetes */}
      <group ref={midRingRef} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <mesh>
          <torusGeometry args={[1.55, 0.012, 16, 90]} />
          <meshStandardMaterial color="#e59866" emissive="#e59866" emissiveIntensity={0.65} transparent opacity={0.75} />
        </mesh>
        <mesh position={[0, 1.55, 0]}>
          <octahedronGeometry args={[0.08, 0]} />
          <meshStandardMaterial color="#e59866" emissive="#e59866" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* Orbiting Pipeline Ring 3: AWS VPC */}
      <group ref={innerRingRef} rotation={[Math.PI / 2.2, -0.4, 0]}>
        <mesh>
          <torusGeometry args={[2.15, 0.008, 12, 100]} />
          <meshStandardMaterial color="#a1a1aa" transparent opacity={0.32} />
        </mesh>
      </group>

      <Sparkles count={45} scale={4.6} size={1.6} speed={0.35} opacity={0.55} color="#818cf8" />
    </group>
  )
}

export default function Hero3DScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.2, 5.1], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -3, -2]} intensity={1.8} color="#5e6ad2" />
      <pointLight position={[3, -2, 3]} intensity={1.2} color="#e59866" />
      <CoreCluster />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.65}
        maxPolarAngle={Math.PI * 0.72}
        minPolarAngle={Math.PI * 0.28}
      />
    </Canvas>
  )
}
