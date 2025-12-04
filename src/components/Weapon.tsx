import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3, Group } from "three";
import { useGameStore } from "../store";
import { RigidBody, BallCollider } from "@react-three/rapier";
import { Sphere } from "@react-three/drei";
import { audio } from "../utils/audio";

// A single droplet of water
const WaterDroplet = ({ position, direction }: { position: Vector3, direction: Vector3 }) => {
  const [visible, setVisible] = useState(true);

  // Despawn after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <RigidBody 
      position={position} 
      linearVelocity={[direction.x * 20, direction.y * 20, direction.z * 20]} 
      type="dynamic" 
      colliders={false} // Manual collider
      gravityScale={0.5}
      userData={{ type: 'projectile' }}
    >
      <BallCollider args={[0.1]} />
      <Sphere args={[0.1]}>
        <meshStandardMaterial color="#60a5fa" transparent opacity={0.8} />
      </Sphere>
    </RigidBody>
  );
};

// The Water Balloon Grenade
const WaterBalloon = ({ position, direction }: { position: Vector3, direction: Vector3 }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000); // 5 sec life
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
     <RigidBody 
      position={position} 
      linearVelocity={[direction.x * 15, (direction.y + 0.5) * 15, direction.z * 15]} 
      type="dynamic" 
      colliders={false}
      restitution={0.5}
      userData={{ type: 'projectile' }}
    >
      <BallCollider args={[0.3]} />
      <Sphere args={[0.3]}>
        <meshStandardMaterial color="purple" />
      </Sphere>
    </RigidBody>
  )
}

export const Weapon = () => {
  const { camera } = useThree();
  const groupRef = useRef<Group>(null);
  const decreaseWater = useGameStore((state) => state.decreaseWater);
  const useBalloon = useGameStore((state) => state.useBalloon);
  const water = useGameStore((state) => state.water);
  
  const [bullets, setBullets] = useState<{id: number, pos: Vector3, dir: Vector3, type: 'stream' | 'balloon'}[]>([]);
  const [lastShot, setLastShot] = useState(0);

  // Sway animation state
  const [sway, setSway] = useState({ x: 0, y: 0 });

  // Input handling for shooting
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      // if (document.pointerLockElement !== document.body) return; // REMOVED STRICT CHECK
      
      const now = Date.now();
      const direction = new Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      const startPos = camera.position.clone().add(new Vector3(0.5, -0.5, 0).applyQuaternion(camera.quaternion)); // Offset to right hand

      if (e.button === 0) { // Left Click - Stream
        // Continuous fire is handled in useFrame or interval, but for single click start:
        // We'll rely on a simple rapid fire check here or just fire one blob for now to keep it simple.
        // Let's make it fire one blob per click for this MVP step, or hold.
        // For better feel, let's do: click = 1 blob.
        
        if (water > 0) {
           setBullets(prev => [...prev, { id: now, pos: startPos, dir: direction, type: 'stream' }]);
           decreaseWater(2);
           audio.playShoot();
        }
      } else if (e.button === 2) { // Right Click - Balloon
         if (useBalloon()) {
            setBullets(prev => [...prev, { id: now, pos: startPos, dir: direction, type: 'balloon' }]);
            audio.playSplash(); // Using splash sound for the throw for now, or we can add a 'throw' sound
         }
      }
    };

    window.addEventListener('mousedown', handleMouseDown);
    return () => window.removeEventListener('mousedown', handleMouseDown);
  }, [camera, water, decreaseWater, useBalloon]);


  useFrame((state) => {
    if (groupRef.current) {
      // Weapon Sway logic
      // We can use mouse movement delta, but simpler is just a bobbing motion when moving.
      // ...
      
      // Sync weapon position to camera
      groupRef.current.position.copy(camera.position);
      groupRef.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <>
      {/* The Gun Model (Visual) */}
      <group ref={groupRef}>
        <group position={[0.4, -0.4, -0.6]}>
          {/* Main Body */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.15, 0.2, 0.6]} />
            <meshStandardMaterial color="#fbbf24" /> {/* Yellow */}
          </mesh>
          {/* Tank */}
          <mesh position={[0, 0.15, -0.1]}>
             <cylinderGeometry args={[0.1, 0.1, 0.4]} rotation={[Math.PI/2, 0, 0]} />
             <meshStandardMaterial color="#38bdf8" /> {/* Cyan Tank */}
          </mesh>
          {/* Barrel */}
          <mesh position={[0, 0.05, -0.4]}>
            <cylinderGeometry args={[0.04, 0.04, 0.3]} rotation={[Math.PI/2, 0, 0]} />
            <meshStandardMaterial color="orange" />
          </mesh>
        </group>
      </group>

      {/* Projectiles */}
      {bullets.map(b => (
        b.type === 'stream' ? 
        <WaterDroplet key={b.id} position={b.pos} direction={b.dir} /> :
        <WaterBalloon key={b.id} position={b.pos} direction={b.dir} />
      ))}
    </>
  );
};
