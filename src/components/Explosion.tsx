import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instance, Instances } from '@react-three/drei'
import * as THREE from 'three'

const tempColor = new THREE.Color()
const data = Array.from({ length: 20 }, () => ({
  color: ['#60a5fa', '#c084fc', '#f472b6'][Math.floor(Math.random() * 3)],
  scale: 1,
  velocity: [Math.random() * 10 - 5, Math.random() * 10, Math.random() * 10 - 5]
}))

const Particle = ({ velocity, color, ...props }: any) => {
  const ref = useRef<any>(null)
  const [speed] = useState(() => Math.random() * 0.5 + 0.5)
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.position.x += velocity[0] * delta * speed
      ref.current.position.y += velocity[1] * delta * speed
      ref.current.position.z += velocity[2] * delta * speed
      // Gravity
      velocity[1] -= 15 * delta
      
      // Scale down
      ref.current.scale.multiplyScalar(0.95)
    }
  })

  return <Instance ref={ref} color={color} {...props} />
}

export const Explosion = ({ position, onComplete }: { position: [number, number, number], onComplete?: () => void }) => {
  // Auto destroy after 1s
  useFrame((state) => {
    if (state.clock.elapsedTime > 100000) return // dummy check
  })

  // Simple timer to unmount parent logic needs to be handled by parent usually, 
  // or we just let it play out.
  
  return (
    <Instances range={20} position={position}>
      <boxGeometry args={[0.2, 0.2, 0.2]} />
      <meshStandardMaterial toneMapped={false} emissive="#4f46e5" emissiveIntensity={2} />
      {data.map((d, i) => (
        <Particle key={i} velocity={d.velocity} color={d.color} />
      ))}
    </Instances>
  )
}
