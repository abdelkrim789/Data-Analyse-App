import { MeshTransmissionMaterial, Text, Float } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function IceBlock({ position, title, subtitle, rotation = [0, 0, 0] }) {
  const mesh = useRef()
  const group = useRef()

  // Create a custom geometry with some randomness for "organic" ice look
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(3.5, 2.2, 0.8, 10, 10, 1)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = pos.getZ(i)
      pos.setZ(i, z + Math.sin(x * 2) * Math.cos(y * 2) * 0.1)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = Math.sin(time * 0.5) * 0.05
      group.current.rotation.x = Math.cos(time * 0.3) * 0.05
    }
  })

  return (
    <group position={position} rotation={rotation} ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={mesh} geometry={geometry} castShadow receiveShadow>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={1}
            chromaticAberration={0.1}
            anisotropy={0.5}
            distortion={0.3}
            distortionScale={0.5}
            temporalDistortion={0.1}
            clearcoat={1}
            roughness={0.1}
            transmission={1}
            ior={1.5}
            color="#d0e8ff"
            attenuationDistance={1}
            attenuationColor="#ffffff"
          />
        </mesh>

        <group position={[0, 0, 0.5]}>
          <Text
            fontSize={0.25}
            color="white"
            maxWidth={2}
            textAlign="center"
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              position={[0, -0.4, 0]}
              fontSize={0.1}
              color="#8E8E93"
              maxWidth={2.5}
              textAlign="center"
            >
              {subtitle}
            </Text>
          )}
        </group>
      </Float>
    </group>
  )
}
