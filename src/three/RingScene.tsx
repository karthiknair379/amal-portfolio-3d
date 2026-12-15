import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Image } from '@react-three/drei'
import * as THREE from 'three'

const IMGS = ['/img/forma.jpg', '/img/blog1.jpg', '/img/relay.jpg', '/img/blog3.jpg', '/img/blog2.jpg', '/img/blog4.jpg']

type Props = { active: boolean; mobile: boolean; velocity: React.MutableRefObject<number> }

/** A tilted carousel of rounded image cards that orbits the portrait. */
function Ring({ mobile, velocity }: Omit<Props, 'active'>) {
  const group = useRef<THREE.Group>(null!)
  const drag = useRef({ on: false, x: 0, v: 0 })
  const count = mobile ? 8 : 12
  const radius = mobile ? 2.0 : 3.3
  const { gl, pointer } = useThree()

  const wp = useMemo(() => new THREE.Vector3(), [])

  // drag to spin
  useEffect(() => {
    const el = gl.domElement
    const down = (e: PointerEvent) => { drag.current.on = true; drag.current.x = e.clientX; el.style.cursor = 'grabbing' }
    const move = (e: PointerEvent) => { if (!drag.current.on) return; drag.current.v = (e.clientX - drag.current.x) * 0.004; drag.current.x = e.clientX }
    const up = () => { drag.current.on = false; el.style.cursor = 'grab' }
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up)
    return () => { el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up) }
  }, [gl])

  useFrame((_, dt) => {
    const d = drag.current
    d.v *= 0.92
    const scrollSpin = velocity.current * 0.0009
    velocity.current *= 0.9
    group.current.rotation.y += dt * 0.12 + d.v + scrollSpin
    // gentle tilt toward the pointer
    group.current.rotation.x += ((-0.26 + pointer.y * 0.06) - group.current.rotation.x) * 0.05
    group.current.rotation.z += ((pointer.x * -0.05) - group.current.rotation.z) * 0.05
    // cards always face outward and fade as they pass behind
    group.current.children.forEach((c) => {
      c.getWorldPosition(wp)
      const m = (c as THREE.Mesh).material as THREE.Material & { opacity: number }
      if (m) { m.transparent = true; m.opacity = THREE.MathUtils.lerp(0.35, 1, (wp.z / radius + 1) / 2) }
    })
  })

  return (
    <group ref={group} rotation={[-0.26, 0, 0]} position={[0, mobile ? -0.95 : -1.05, 0]}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2
        return (
          <Image
            key={i}
            url={IMGS[i % IMGS.length]}
            position={[Math.sin(a) * radius, Math.sin(i * 1.7) * 0.25, Math.cos(a) * radius]}
            rotation={[0, a, 0]}
            scale={mobile ? [0.95, 0.66] : [1.25, 0.84]}
            radius={0.12}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        )
      })}
    </group>
  )
}

function Portrait({ mobile }: { mobile: boolean }) {
  const ref = useRef<THREE.Mesh>(null!)
  const { pointer } = useThree()
  useFrame(() => {
    ref.current.position.x += (pointer.x * 0.12 - ref.current.position.x) * 0.05
  })
  return <Image ref={ref as any} url="/img/amal.png" transparent toneMapped={false} position={[0, mobile ? -0.6 : -0.5, 0]} scale={mobile ? [2.6, 3.65] : [2.95, 4.15]} />
}

export default function RingScene({ active, mobile, velocity }: Props) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 2]} camera={{ position: [0, 0.4, 7.4], fov: mobile ? 52 : 40 }} gl={{ alpha: true, antialias: true }} style={{ touchAction: 'pan-y', cursor: 'grab' }}>
      <Portrait mobile={mobile} />
      <Ring mobile={mobile} velocity={velocity} />
    </Canvas>
  )
}
