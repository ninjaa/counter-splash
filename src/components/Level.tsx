import { RigidBody } from "@react-three/rapier";
import { Box } from "@react-three/drei";
import { Target } from "./Target";
import { Building } from "./Environment/Building";
import { Tree, Hydrant } from "./Environment/Props";
import { useMemo } from "react";
import { createRoadTexture } from "../utils/textures";

export const Level = () => {
  const roadTexture = useMemo(() => createRoadTexture(), []);

  return (
    <>
      {/* GROUND */}
      <RigidBody type="fixed" friction={1}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial map={roadTexture} color="#475569" />
        </mesh>
      </RigidBody>

      {/* STREET MARKINGS (Visual Only) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[8, 200]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Dashed Line */}
       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} receiveShadow>
        <planeGeometry args={[0.5, 200]} />
        <meshStandardMaterial color="#fbbf24" /> {/* Yellow Line */}
      </mesh>

      {/* BUILDINGS */}
      {/* Left Side */}
      <Building position={[-25, 15, 0]} size={[20, 30, 20]} color="#fbcfe8" />
      <Building position={[-25, 20, 25]} size={[20, 40, 20]} color="#c4b5fd" />
      <Building position={[-25, 12, -25]} size={[20, 24, 20]} color="#bae6fd" />

      {/* Right Side */}
      <Building position={[25, 18, 5]} size={[20, 36, 20]} color="#a7f3d0" />
      <Building position={[25, 10, 30]} size={[20, 20, 20]} color="#fde68a" />
      <Building position={[25, 25, -20]} size={[20, 50, 20]} color="#e9d5ff" />

      {/* Back Alley */}
      <Building position={[0, 10, -40]} size={[40, 20, 10]} color="#cbd5e1" />
      
      {/* PROPS */}
      <Tree position={[-8, 0, 5]} />
      <Tree position={[-8, 0, 15]} />
      <Tree position={[-8, 0, -5]} />
      
      <Tree position={[8, 0, 10]} />
      <Tree position={[8, 0, -10]} />

      <Hydrant position={[6, 1, 0]} />
      <Hydrant position={[-6, 1, 20]} />

      {/* OBSTACLES */}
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
