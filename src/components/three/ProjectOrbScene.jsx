import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMediaQuery } from '../../hooks/useEnvironment'

const DUST_COUNT = 90

const DUST_POSITIONS = (() => {
  const positions = new Float32Array(DUST_COUNT * 3)
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let i = 0; i < DUST_COUNT; i += 1) {
    const radius = 1.8 + rand() * 1.05
    const theta = rand() * Math.PI * 2
    const phi = Math.acos(2 * rand() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.82
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.7
  }
  return positions
})()

function OrbitingRing({ radius, tilt, speed, color, opacity, dotSize = 0.05 }) {
  const spinRef = useRef(null)

  useFrame((_, delta) => {
    if (spinRef.current) spinRef.current.rotation.z += delta * speed
  })

  return (
    <group rotation={tilt}>
      <mesh ref={spinRef}>
        <torusGeometry args={[radius, 0.0065, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[dotSize, 16, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        <mesh position={[-radius, 0, 0]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[dotSize * 0.55, 12, 12]} />
          <meshBasicMaterial color={color} transparent opacity={opacity * 1.4} toneMapped={false} />
        </mesh>
      </mesh>
    </group>
  )
}

function GlowHalo({ texture }) {
  return (
    <sprite scale={[6.2, 6.2, 1]}>
      <spriteMaterial
        map={texture}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        opacity={0.75}
      />
    </sprite>
  )
}

function CoreAssembly({ compact }) {
  const sphereRef = useRef(null)
  const assemblyRef = useRef(null)
  const dustRef = useRef(null)

  const glowTexture = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, 'rgba(255, 120, 32, 0.62)')
    gradient.addColorStop(0.42, 'rgba(255, 106, 0, 0.18)')
    gradient.addColorStop(1, 'rgba(255, 106, 0, 0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])

  const dustGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(DUST_POSITIONS, 3))
    return geometry
  }, [])

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * (compact ? 0.34 : 0.46)
    }
    if (assemblyRef.current) {
      assemblyRef.current.rotation.y += delta * 0.16
      assemblyRef.current.rotation.x = Math.sin(time * 0.3) * 0.09
    }
    if (dustRef.current) {
      dustRef.current.rotation.y -= delta * 0.05
    }
  })

  return (
    <group ref={assemblyRef}>
      <GlowHalo texture={glowTexture} />

      <group ref={sphereRef}>
        <mesh>
          <sphereGeometry args={[1.4, compact ? 36 : 56, compact ? 36 : 56]} />
          <meshStandardMaterial
            color="#161616"
            roughness={0.24}
            metalness={0.7}
            emissive="#4a1e06"
            emissiveIntensity={0.55}
          />
        </mesh>
        <mesh scale={1.014}>
          <icosahedronGeometry args={[1.4, compact ? 1 : 2]} />
          <meshBasicMaterial color="#ff6a00" wireframe transparent opacity={0.34} toneMapped={false} />
        </mesh>
      </group>

      <OrbitingRing
        radius={1.82}
        tilt={[1.12, 0.18, 0]}
        speed={0.52}
        color="#ff6a00"
        opacity={0.6}
        dotSize={0.055}
      />
      <OrbitingRing
        radius={2.08}
        tilt={[-0.92, -0.32, 0.35]}
        speed={-0.36}
        color="#ffffff"
        opacity={0.32}
        dotSize={0.042}
      />

      <points ref={dustRef} geometry={dustGeometry}>
        <pointsMaterial
          color="#ffd2b0"
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.7}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  )
}

export default function ProjectOrbScene({ active = true }) {
  const compact = useMediaQuery('(max-width: 639px)')

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={compact ? [1, 1.3] : [1, 1.65]}
      camera={{ position: [0, 0.2, 6.6], fov: 38, near: 0.1, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
      }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[-4, -1, 2]} intensity={0.8} color="#ff9a52" />
      <pointLight position={[-2.6, -1.6, 3]} intensity={28} distance={12} decay={2} color="#ff6a00" />
      <CoreAssembly compact={compact} />
    </Canvas>
  )
}
