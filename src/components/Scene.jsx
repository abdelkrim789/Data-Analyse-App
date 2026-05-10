import { useScroll } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import IceBlock from './IceBlock'
import Environment from './Environment'
import Particles from './Particles'

export default function Scene() {
  const scroll = useScroll()
  const group = useRef()

  useFrame((state, delta) => {
    const offset = scroll.offset
    const targetZ = -offset * 70
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ + 8, 0.05)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(offset * Math.PI * 2) * 1.5, 0.02)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, Math.cos(offset * Math.PI * 2) * 1.0, 0.02)
    state.camera.lookAt(0, 0, targetZ - 20)
  })

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 0, 50]} />

      <Environment />

      <group ref={group}>
        {/* Intro */}
        <IceBlock
          position={[0, 0, 0]}
          title="ABDELKRIM GHEBOULI"
          subtitle="SAP Consultant & Backend Developer"
        />

        {/* Expertise */}
        <IceBlock
          position={[4, -2, -12]}
          title="SAP & ERP EXPERTISE"
          subtitle="S/4HANA Implementation | Business Process Integration | ERP Support"
          rotation={[0, -0.2, 0]}
        />

        {/* Skills */}
        <IceBlock
          position={[-4, 2, -24]}
          title="BACKEND & DATA"
          subtitle="Laravel | Java | ABAP Cloud | Python | SAP Analytics"
          rotation={[0, 0.2, 0]}
        />

        {/* Experience */}
        <IceBlock
          position={[3, -1, -36]}
          title="PROFESSIONAL EXPERIENCE"
          subtitle="Data Analyst @ Géant Electronics | Backend Lead @ Freelance"
          rotation={[0, -0.1, 0]}
        />

        {/* Projects */}
        <IceBlock
          position={[-3, -2, -48]}
          title="FEATURED PROJECTS"
          subtitle="Olive Palace Digital Platform | Jewelry Store Management"
          rotation={[0, 0.1, 0]}
        />

        {/* Certifications */}
        <IceBlock
          position={[2, 2, -60]}
          title="SAP CERTIFICATIONS"
          subtitle="TS410 S/4HANA | S4C03 Cloud Implementation | ABAP Cloud Developer"
          rotation={[0, -0.2, 0]}
        />

        {/* Contact */}
        <IceBlock
          position={[0, 0, -72]}
          title="LET'S CONNECT"
          subtitle="abdelkrimghebouli.34@gmail.com | LinkedIn: abdelkrim-ghebouli"
        />
      </group>

      <Particles count={3000} />
    </>
  )
}
