import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const ORB_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 modelViewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-modelViewPosition.xyz);
    gl_Position = projectionMatrix * modelViewPosition;
  }
`

const ORB_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uBright;
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uGlow;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    vec3 lightDir = normalize(vec3(0.55, 0.75, 0.7));

    float diffuse = max(dot(n, lightDir), 0.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4);

    float flow = 0.5 + 0.5 * sin(
      vUv.y * 9.0 + uTime * 0.24 + sin(vUv.x * 12.566 + uTime * 0.14) * 0.65
    );

    vec3 base = mix(uDeep, uMid, smoothstep(0.05, 0.95, flow * 0.55 + diffuse * 0.55));
    float specular = pow(max(dot(reflect(-lightDir, n), v), 0.0), 30.0);

    vec3 color = base + uGlow * (fresnel * 0.95 + diffuse * 0.22) * uBright;
    color += vec3(1.0, 0.94, 0.86) * specular * 0.65 * uBright;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export default function GlowOrb({
  radius = 1.35,
  segments = 96,
  spin = 0.08,
  bright = 1,
}) {
  const meshRef = useRef(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBright: { value: bright },
      uDeep: { value: new THREE.Color('#120b06') },
      uMid: { value: new THREE.Color('#8a2f10') },
      uGlow: { value: new THREE.Color('#c2410c') },
    }),
    [bright],
  )

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime
    if (!meshRef.current) return
    meshRef.current.rotation.y += delta * spin
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.1
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius, segments, segments]} />
      <shaderMaterial
        vertexShader={ORB_VERTEX}
        fragmentShader={ORB_FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  )
}
