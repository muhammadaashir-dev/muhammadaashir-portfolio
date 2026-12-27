import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GlowOrb from './GlowOrb'
import { useMediaQuery } from '../../hooks/useEnvironment'

function CameraRig() {
  const { camera, pointer } = useThree()

  useFrame((state, delta) => {
    const ease = 1 - Math.pow(0.002, Math.min(delta, 0.05))
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.34, ease)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.24, ease)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function DotSphere({ count = 150, radius = 1.86 }) {
  const pointsRef = useRef(null)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      positions[i * 3] = Math.cos(theta) * r * radius
      positions[i * 3 + 1] = y * radius
      positions[i * 3 + 2] = Math.sin(theta) * r * radius
    }

    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return buffer
  }, [count, radius])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y -= delta * 0.11
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.14
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#f2491f"
        size={0.036}
        sizeAttenuation
        transparent
        opacity={0.72}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

function SynapseRing({ radius, tilt, speed, color, opacity, nodes = 2, offset = 0 }) {
  const orbitRef = useRef(null)

  useFrame((_, delta) => {
    if (orbitRef.current) orbitRef.current.rotation.z += delta * speed
  })

  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.007, 8, 200]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
      </mesh>
      <group ref={orbitRef}>
        {Array.from({ length: nodes }).map((_, index) => {
          const angle = offset + (index * Math.PI * 2) / nodes
          return (
            <mesh
              key={index}
              position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
              rotation={[index * 0.9 + offset, index * 0.5, 0]}
            >
              {index % 2 === 0 ? (
                <octahedronGeometry args={[0.1, 0]} />
              ) : (
                <sphereGeometry args={[0.07, 16, 16]} />
              )}
              <meshStandardMaterial
                color={index % 2 === 0 ? '#a81c00' : '#ffffff'}
                emissive={index % 2 === 0 ? '#e62400' : '#a3a3a3'}
                emissiveIntensity={1}
                roughness={0.25}
                metalness={0.4}
              />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

function Particles({ count = 55, radius = 3.2 }) {
  const pointsRef = useRef(null)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = radius * (0.45 + Math.random() * 0.55)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.82
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.6
    }
    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return buffer
  }, [count, radius])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.02
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#f58e6e"
        size={0.034}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

function VisionContent() {
  const { size } = useThree()
  const assemblyRef = useRef(null)
  const wireRef = useRef(null)
  const scale = size.width < 430 ? 0.8 : 0.96

  useFrame((state, delta) => {
    if (assemblyRef.current) {
      assemblyRef.current.rotation.y += delta * 0.045
      assemblyRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.08
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.11
      wireRef.current.rotation.z += delta * 0.04
    }
  })

  return (
    <>
      <CameraRig />
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={2.6} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={28} distance={12} decay={2} color="#e62400" />

      <group scale={scale}>
        <Particles />

        <group ref={assemblyRef}>
          <DotSphere />
          <SynapseRing
            radius={2.16}
            tilt={[1.16, 0.24, 0.1]}
            speed={0.2}
            color="#e62400"
            opacity={0.65}
            nodes={2}
            offset={0.4}
          />
          <SynapseRing
            radius={2.46}
            tilt={[1.4, -0.34, 0.45]}
            speed={-0.13}
            color="#ffffff"
            opacity={0.2}
            nodes={2}
            offset={2.4}
          />
          <SynapseRing
            radius={1.5}
            tilt={[0.35, 0.8, 0.9]}
            speed={0.16}
            color="#e62400"
            opacity={0.3}
            nodes={1}
            offset={1.6}
          />
        </group>

        <GlowOrb radius={0.92} segments={size.width < 430 ? 48 : 88} spin={0.16} bright={1.18} />

        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.3, 1]} />
          <meshBasicMaterial color="#a81c00" wireframe transparent opacity={0.3} toneMapped={false} />
        </mesh>
      </group>
    </>
  )
}

export default function VisionScene({ active = true }) {
  const compact = useMediaQuery('(max-width: 639px)')

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={compact ? [1, 1.3] : [1, 1.65]}
      camera={{ position: [0, 0, 6.4], fov: 42, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
      }}
    >
      <VisionContent />
    </Canvas>
  )
}
