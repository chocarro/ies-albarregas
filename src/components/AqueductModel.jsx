import { useRef, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Stage } from '@react-three/drei'
import { Model } from './Isla'

export default function AqueductModel() {
  const groupRef = useRef()
  const isUserInteracting = useRef(false)

  useFrame((_, delta) => {
    if (groupRef.current && !isUserInteracting.current) {
      groupRef.current.rotation.y += delta * 0.15
    }
  })

  return (
    <>
      <Suspense fallback={null}>
        <Stage
          environment="city"
          intensity={0.6}
          adjustCamera={false}
        >
          <group
            ref={groupRef}
            scale={0.22}
            position={[0, -2, 0]}
          >
            <Model />
          </group>
        </Stage>
      </Suspense>
      <OrbitControls
        makeDefault
        enableZoom={true}
        enablePan={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2}
        onStart={() => { isUserInteracting.current = true }}
        onEnd={() => { isUserInteracting.current = false }}
      />
    </>
  )
}