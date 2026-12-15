import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** A slowly breathing torus-knot made of thousands of glowing points. */
function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null!)
  const { positions, colors, base } = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(2.2, 0.75, 400, 32)
    const src = geo.attributes.position.array as Float32Array
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const a = new THREE.Color('#FFB53D'), b = new THREE.Color('#B9A6FF'), c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      const j = Math.floor(Math.random() * (src.length / 3)) * 3
      positions[i * 3] = src[j] + (Math.random() - 0.5) * 0.35
      positions[i * 3 + 1] = src[j + 1] + (Math.random() - 0.5) * 0.35
      positions[i * 3 + 2] = src[j + 2] + (Math.random() - 0.5) * 0.35
      c.copy(a).lerp(b, Math.random())
      colors.set([c.r, c.g, c.b], i * 3)
    }
    geo.dispose()
    return { positions, colors, base: positions.slice() }
  }, [count])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    ref.current.rotation.y += dt * 0.12
    ref.current.rotation.x = state.pointer.y * 0.3
    ref.current.rotation.z = state.pointer.x * 0.2
    const p = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i += 3) {
      const k = i * 3
      const w = 1 + Math.sin(t * 1.2 + base[k + 1] * 1.5) * 0.04
      p[k] = base[k] * w; p[k + 1] = base[k + 1] * w; p[k + 2] = base[k + 2] * w
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.9} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

export default function ContactScene({ active, mobile }: { active: boolean; mobile: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 0, 7.5], fov: 45 }} gl={{ alpha: true, antialias: false }}>
      <Particles count={mobile ? 6000 : 14000} />
    </Canvas>
  )
}
