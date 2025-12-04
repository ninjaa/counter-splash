import { RigidBody } from "@react-three/rapier";

export const Tree = ({ position }: { position: [number, number, number] }) => {
  return (
    <RigidBody type="fixed" colliders="hull" position={position}>
      {/* Trunk */}
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.4, 3, 8]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      {/* Leaves - Kawaii Bubble Style */}
      <mesh position={[0, 3.5, 0]} castShadow>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#4ade80" />
      </mesh>
       <mesh position={[1, 3, 0]} castShadow>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#86efac" />
      </mesh>
       <mesh position={[-1, 3, 0.5]} castShadow>
        <dodecahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
    </RigidBody>
  );
};

export const Hydrant = ({ position }: { position: [number, number, number] }) => {
    return (
        <RigidBody type="dynamic" colliders="hull" position={position} mass={5}>
            <mesh position={[0, 0.5, 0]} castShadow>
                <cylinderGeometry args={[0.3, 0.3, 1]} />
                <meshStandardMaterial color="#ef4444" />
            </mesh>
             <mesh position={[0, 1.1, 0]} castShadow>
                <sphereGeometry args={[0.3]} />
                <meshStandardMaterial color="#ef4444" />
            </mesh>
             {/* Nozzles */}
             <mesh position={[0.3, 0.8, 0]} rotation={[0, 0, -Math.PI/2]}>
                <cylinderGeometry args={[0.1, 0.1, 0.2]} />
                <meshStandardMaterial color="#d1d5db" />
            </mesh>
        </RigidBody>
    )
}
