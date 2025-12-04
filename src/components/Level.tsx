import { RigidBody } from "@react-three/rapier";
import { Box } from "@react-three/drei";
import { Target } from "./Target";

export const Level = () => {
  return (
    <>
      {/* GROUND */}
      <RigidBody type="fixed" friction={1}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
      </RigidBody>

      {/* STREET MARKINGS (Visual Only) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[10, 100]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* BUILDINGS */}
      {/* Building 1: Left Block */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[10, 20, 10]} position={[-15, 10, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#fbcfe8" /> {/* Pastel Pink */}
        </Box>
      </RigidBody>

      {/* Building 2: Right Block */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[10, 25, 10]} position={[15, 12.5, 5]} receiveShadow castShadow>
          <meshStandardMaterial color="#bae6fd" /> {/* Pastel Blue */}
        </Box>
      </RigidBody>

      {/* Building 3: Back Block */}
      <RigidBody type="fixed" colliders="cuboid">
        <Box args={[20, 15, 8]} position={[0, 7.5, -20]} receiveShadow castShadow>
          <meshStandardMaterial color="#bbf7d0" /> {/* Pastel Green */}
        </Box>
      </RigidBody>
      
      {/* OBSTACLES */}
      {/* Simple Boxes acting as Crates/Cover */}
      <RigidBody type="dynamic" position={[2, 2, 5]}>
        <Box args={[1, 1, 1]} castShadow>
          <meshStandardMaterial color="orange" />
        </Box>
      </RigidBody>

      <RigidBody type="dynamic" position={[-2, 4, 5]}>
         <Box args={[1, 1, 1]} castShadow>
          <meshStandardMaterial color="purple" />
        </Box>
      </RigidBody>

      {/* TARGETS */}
      <Target position={[0, 4, -5]} />
      <Target position={[-10, 3, 0]} />
      <Target position={[10, 6, 5]} />
      <Target position={[0, 8, -15]} />
    </>
  );
};
