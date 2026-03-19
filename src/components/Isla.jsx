import { useGLTF } from '@react-three/drei'

export function Model(props) {
  const { nodes, materials } = useGLTF('/Isla.glb')
  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.Isla.geometry} material={materials.Material} position={[-2.974, -0.646, 0.04]} scale={1.606} />
      <mesh geometry={nodes.Agua.geometry} material={materials.Material} position={[12.86, -0.192, 0.036]} scale={1.606} />
      <mesh geometry={nodes.Roca_1.geometry} material={materials.Material} position={[11.692, 0.371, -2.636]} scale={1.606} />
      <mesh geometry={nodes.Roca_2.geometry} material={materials.Material} position={[11.682, 0.343, 2.441]} rotation={[0.146, 0.109, -0.06]} scale={2.377} />
      <mesh geometry={nodes.Roca_3.geometry} material={materials.Material} position={[10.728, 0.24, -0.421]} rotation={[2.944, 0.744, -3.051]} scale={2.753} />
      <mesh geometry={nodes.Arbol.geometry} material={materials.Material} position={[-2.974, 4.215, 0.04]} rotation={[0.082, -0.188, 0.015]} scale={[1.249, 0.684, 1.249]} />
      <mesh geometry={nodes.Arbol001.geometry} material={materials['Material.002']} position={[-6.659, 3.135, 0.04]} rotation={[2.941, 1.156, -2.958]} scale={[0.982, 0.538, 0.982]} />
      <mesh geometry={nodes.Cylinder002.geometry} material={nodes.Cylinder002.material} position={[0.914, 0.621, 11.017]} />
      <mesh geometry={nodes.Cylinder001.geometry} material={materials['Material.003']} position={[1.318, 0.621, 1.297]} />
      <mesh geometry={nodes.Cylinder003.geometry} material={nodes.Cylinder003.material} position={[0.914, 7.315, 11.017]} />
      <mesh geometry={nodes.Cylinder004.geometry} material={nodes.Cylinder004.material} position={[1.318, 7.315, 1.297]} />
      <mesh geometry={nodes.Cylinder005.geometry} material={materials['Material.001']} position={[1.318, 0.621, -8.73]} />
    </group>
  )
}

useGLTF.preload('/Isla.glb')