import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { Box } from '@react-three/drei';
import { createWindowTexture } from '../../utils/textures';
import * as THREE from 'three';

interface BuildingProps {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}

export const Building = ({ position, size, color }: BuildingProps) => {
  const texture = useMemo(() => createWindowTexture(color), [color]);
  
  // We want the texture to repeat based on size
  texture.repeat.set(size[0] / 5, size[1] / 5);

  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <Box args={size} receiveShadow castShadow>
        <meshStandardMaterial map={texture} />
      </Box>
      {/* Roof Top Detail (Water Tower or AC Unit) */}
      <Box args={[size[0] * 0.6, 1, size[2] * 0.6]} position={[0, size[1] / 2 + 0.5, 0]}>
        <meshStandardMaterial color="#475569" />
      </Box>
    </RigidBody>
  );
};
