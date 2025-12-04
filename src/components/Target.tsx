import { useState, useEffect } from "react";
import { RigidBody } from "@react-three/rapier";
import { Sphere } from "@react-three/drei";
import { useGameStore } from "../store";
import { audio } from "../utils/audio";
import { Explosion } from "./Explosion";

export const Target = ({ position }: { position: [number, number, number] }) => {
  const [active, setActive] = useState(true);
  const [exploded, setExploded] = useState(false);
  const addScore = useGameStore((state) => state.addScore);

  // Remove the explosion after it plays
  useEffect(() => {
    if (exploded) {
      const t = setTimeout(() => setActive(false), 1000);
      return () => clearTimeout(t);
    }
  }, [exploded]);

  if (!active) return null;
  if (exploded) return <Explosion position={position} />;

  return (
    <RigidBody 
      type="fixed" 
      position={position} 
      colliders="ball"
      onCollisionEnter={({ other }) => {
        if (other.rigidBodyObject && other.rigidBodyObject.userData && (other.rigidBodyObject.userData as any).type === 'projectile') {
           setExploded(true);
           addScore(100);
           audio.playPop();
        }
      }}
    >
      <Sphere args={[1]}>
         <meshStandardMaterial color="#ef4444" />
      </Sphere>
      {/* Simple face decal or geometry to make it Kawaii */}
      <Sphere args={[0.2]} position={[-0.3, 0.2, 0.8]}>
         <meshStandardMaterial color="black" />
      </Sphere>
      <Sphere args={[0.2]} position={[0.3, 0.2, 0.8]}>
         <meshStandardMaterial color="black" />
      </Sphere>
    </RigidBody>
  );
};
