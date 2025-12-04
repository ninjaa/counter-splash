import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { RigidBody, CapsuleCollider, useRapier } from "@react-three/rapier";
import { useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { Vector3 } from "three";
import { audio } from "../utils/audio";

const SPEED = 5;
const JUMP_FORCE = 4;

export const Player = () => {
  const { camera } = useThree();
  const rigidBody = useRef<any>(null);
  const [subscribeKeys, getKeys] = useKeyboardControls();
  
  const direction = new Vector3();
  const frontVector = new Vector3();
  const sideVector = new Vector3();

  useFrame((state) => {
    if (!rigidBody.current) return;

    const { forward, backward, left, right, jump } = getKeys();
    
    const velocity = rigidBody.current.linvel();

    // Camera follows player
    const translation = rigidBody.current.translation();
    camera.position.set(translation.x, translation.y + 1.5, translation.z);

    // Movement Logic
    frontVector.set(0, 0, Number(backward) - Number(forward));
    sideVector.set(Number(left) - Number(right), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(SPEED)
      .applyEuler(camera.rotation);

    rigidBody.current.setLinvel(
      { x: direction.x, y: velocity.y, z: direction.z },
      true
    );

    // Jumping
    // Simple jump check (in a real game, use raycast to check if grounded)
    if (jump && Math.abs(velocity.y) < 0.1) {
      rigidBody.current.setLinvel({ x: velocity.x, y: JUMP_FORCE, z: velocity.z }, true);
      audio.playJump();
    }
  });

  return (
    <RigidBody 
      ref={rigidBody} 
      colliders={false} 
      mass={1} 
      type="dynamic" 
      position={[0, 5, 10]} 
      enabledRotations={[false, false, false]}
      friction={0}
    >
      <CapsuleCollider args={[0.75, 0.5]} />
    </RigidBody>
  );
};
