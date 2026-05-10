import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Particles({ count = 2000 }) {
  const points = useRef()
  const mouse = useRef([0, 0])

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const randoms = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      randoms[i] = Math.random()
    }
    return { positions, randoms }
  }, [count])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    const { positions } = points.current.geometry.attributes

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const random = particles.randoms[i]

      // Floating movement
      positions.array[i3 + 1] += Math.sin(time + random * 10) * 0.005
      positions.array[i3] += Math.cos(time + random * 10) * 0.005

      // Gentle attraction to mouse (simplified)
      positions.array[i3] += (state.mouse.x * 10 - positions.array[i3]) * 0.01 * random
      positions.array[i3 + 1] += (state.mouse.y * 10 - positions.array[i3 + 1]) * 0.01 * random
    }
    positions.needsUpdate = true

    points.current.rotation.y = time * 0.05
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#007AFF"
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
