import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as random from 'maath/random/dist/maath-random.esm'

function StarField(props) {
  const ref = useRef()
  // 5000 points spread inside a sphere
  const sphere = useMemo(
    () => random.inSphere(new Float32Array(5000 * 3), { radius: 1.5 }),
    []
  )

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x -= delta / 18
    ref.current.rotation.y -= delta / 24
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#22d3ee"
          size={0.0045}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

export default function NeuralBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <StarField />
        </Suspense>
      </Canvas>
      {/* radial glow overlay for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, rgba(139,92,246,0.18), transparent 55%), radial-gradient(circle at 80% 80%, rgba(34,211,238,0.12), transparent 50%)',
        }}
      />
    </div>
  )
}
