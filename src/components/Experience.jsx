import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Scene from './Scene'
import { Loader, ScrollControls } from '@react-three/drei'
import Effects from './Effects'

export default function Experience() {
  return (
    <>
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 35 }}
        gl={{
          antialias: true,
          stencil: false,
          depth: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          gl.setClearColor('#050505')
        }}
      >
        <Suspense fallback={null}>
          <ScrollControls pages={7} damping={0.1}>
            <Scene />
            <Effects />
          </ScrollControls>
        </Suspense>
      </Canvas>
      <Loader />
    </>
  )
}
