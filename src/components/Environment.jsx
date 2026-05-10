import { ContactShadows, Environment as DreiEnvironment, Stars } from '@react-three/drei'

export default function Environment() {
  return (
    <>
      <DreiEnvironment preset="city" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ContactShadows
        opacity={0.4}
        scale={20}
        blur={2.4}
        far={4.5}
        resolution={256}
        color="#000000"
      />
    </>
  )
}
