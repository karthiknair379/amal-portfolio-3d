import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, Lightformer, Sparkles, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function Rig() {
  const { camera, pointer } = useThree()
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    v.set(pointer.x * 0.9, pointer.y * 0.55, 6.2)
    camera.position.lerp(v, 1 - Math.pow(0.02, dt))
    camera.lookAt(0, 0.1, 0)
  })
  return null
}

function Core({ mobile }: { mobile: boolean }) {
  const mesh = useRef<THREE.Mesh>(null!)
  const mat = useRef<any>(null!)
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    mesh.current.rotation.y += dt * 0.15
    mesh.current.rotation.x = Math.sin(t * 0.3) * 0.2
    // the blob gets more liquid when the pointer moves fast
    const p = state.pointer
    const target = 0.38 + Math.min(Math.hypot(p.x, p.y) * 0.12, 0.18)
    if (mat.current) mat.current.distort += (target - mat.current.distort) * 0.05
  })
  return (
    <mesh ref={mesh} position={[0, mobile ? -0.22 : 0.05, 0]} scale={mobile ? 0.85 : 1.38}>
      <icosahedronGeometry args={[1, mobile ? 48 : 96]} />
      <MeshDistortMaterial
        ref={mat}
        color="#FFB53D"
        emissive="#FF6A1A"
        emissiveIntensity={0.18}
        roughness={0.12}
        metalness={0.55}
        clearcoat={1}
        clearcoatRoughness={0.1}
        distort={0.38}
        speed={1.8}
      />
    </mesh>
  )
}

function Glass({ position, scale = 1, children, speed = 1.4, color = '#B9A6FF' }: { position: [number, number, number]; scale?: number; children: React.ReactNode; speed?: number; color?: string }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((_, dt) => { ref.current.rotation.x += dt * 0.35 * speed; ref.current.rotation.y += dt * 0.25 * speed })
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={ref} position={position} scale={scale}>
        {children}
        <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.14} clearcoat={1} clearcoatRoughness={0.08} iridescence={0.6} iridescenceIOR={1.4} envMapIntensity={1.6} />
      </mesh>
    </Float>
  )
}

function Solid({ position, color, scale = 1, children }: { position: [number, number, number]; color: string; scale?: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((_, dt) => { ref.current.rotation.z += dt * 0.4; ref.current.rotation.y += dt * 0.3 })
  return (
    <Float speed={1.8} rotationIntensity={1} floatIntensity={1.8}>
      <mesh ref={ref} position={position} scale={scale}>
        {children}
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.3} />
      </mesh>
    </Float>
  )
}

export default function HeroScene({ active, mobile }: { active: boolean; mobile: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#fff2dc" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#B9A6FF" />
      <pointLight position={[3, -3, 3]} intensity={20} color="#FF8A3D" />

      <Core mobile={mobile} />

      <Glass position={mobile ? [-1.35, 1.75, 0.6] : [-3.2, 1.2, 0.4]} scale={mobile ? 0.4 : 0.5} color="#B9A6FF">
        <torusGeometry args={[1, 0.38, 48, 96]} />
      </Glass>
      <Glass position={mobile ? [1.4, -0.9, 0.8] : [3.1, -1.0, 0.6]} scale={mobile ? 0.4 : 0.5} speed={1} color="#F4EFE9">
        <icosahedronGeometry args={[1, 0]} />
      </Glass>
      {!mobile && (
        <Glass position={[2.7, 1.45, -0.6]} scale={0.32} speed={1.8} color="#FF8A3D">
          <torusKnotGeometry args={[1, 0.32, 160, 24]} />
        </Glass>
      )}
      <Solid position={mobile ? [1.45, 1.6, 0.4] : [-2.5, -1.4, 1]} color="#7CF2C2" scale={0.32}>
        <octahedronGeometry args={[1, 0]} />
      </Solid>
      {!mobile && (
        <Solid position={[3.7, 0.55, -1]} color="#B9A6FF" scale={0.2}>
          <sphereGeometry args={[1, 32, 32]} />
        </Solid>
      )}
      <Solid position={mobile ? [-1.5, -0.8, 0] : [-1.9, 1.95, -1]} color="#FFB53D" scale={0.16}>
        <boxGeometry args={[1.4, 1.4, 1.4]} />
      </Solid>

      <Sparkles count={mobile ? 40 : 90} scale={[10, 6, 4]} size={2.2} speed={0.35} color="#FFD58A" opacity={0.7} />
      <ContactShadows position={[0, -2.4, 0]} opacity={0.45} scale={12} blur={2.6} far={4} color="#000" />

      {/* studio reflections built from light shapes — no HDR download */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[12, 2, 1]} color="#fff" />
        <Lightformer form="rect" intensity={3} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#FFB53D" />
        <Lightformer form="rect" intensity={3} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color="#B9A6FF" />
        <Lightformer form="ring" intensity={2} position={[0, 0, 6]} scale={4} color="#ffffff" />
      </Environment>
      <Rig />
    </Canvas>
  )
}
