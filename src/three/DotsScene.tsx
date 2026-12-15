import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** A field of instanced dots that ripples outward from the pointer. */
function Field({ cols, rows }: { cols: number; rows: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])
  const sun = useMemo(() => new THREE.Color('#FFB53D'), [])
  const tom = useMemo(() => new THREE.Color('#FF5A36'), [])
  const coal = useMemo(() => new THREE.Color('#1A1714'), [])
  const p = useRef(new THREE.Vector2(0, 0))

  useFrame((state) => {
    const t = state.clock.elapsedTime
    p.current.lerp(new THREE.Vector2(state.pointer.x * 7, state.pointer.y * 3.5), 0.08)
    let i = 0
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const px = (x - cols / 2) * 0.42, py = (y - rows / 2) * 0.42
        const d = Math.hypot(px - p.current.x, py - p.current.y)
        const wave = Math.sin(d * 1.4 - t * 2.4) * Math.exp(-d * 0.18)
        const s = 0.05 + Math.max(0, wave) * 0.11
        dummy.position.set(px, py, wave * 0.6)
        dummy.scale.setScalar(s / 0.08)
        dummy.updateMatrix()
        mesh.current.setMatrixAt(i, dummy.matrix)
        color.copy(coal).lerp(wave > 0.35 ? tom : sun, Math.min(1, Math.max(0, wave * 1.6)))
        mesh.current.setColorAt(i, color)
        i++
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, cols * rows]} rotation={[-0.5, 0, 0]}>
      <sphereGeometry args={[0.08, 10, 10]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

export default function DotsScene({ active, mobile }: { active: boolean; mobile: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 50 }} gl={{ alpha: true }}>
      <Field cols={mobile ? 22 : 44} rows={mobile ? 26 : 20} />
    </Canvas>
  )
}
