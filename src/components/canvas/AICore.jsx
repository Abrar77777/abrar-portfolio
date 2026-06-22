import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  Float, OrbitControls, Icosahedron, MeshDistortMaterial, Sphere, Environment,
} from '@react-three/drei'

function Core() {
  return (
    <Float speed={1.6} rotationIntensity={1.1} floatIntensity={1.4}>
      {/* glowing distorted AI brain orb */}
      <Icosahedron args={[1.15, 8]}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#22d3ee"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.9}
          distort={0.4}
          speed={2}
        />
      </Icosahedron>

      {/* wireframe shell */}
      <Sphere args={[1.45, 24, 24]}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.12} />
      </Sphere>
    </Float>
  )
}

export default function AICore() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 3, 3]} intensity={2} color="#22d3ee" />
        <pointLight position={[-3, -2, -2]} intensity={3} color="#8b5cf6" />
        <Core />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Suspense>
    </Canvas>
  )
}
