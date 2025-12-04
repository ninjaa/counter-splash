import * as THREE from 'three';

export const createWindowTexture = (color: string) => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Background (Building Wall)
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 512, 512);

  // Windows
  ctx.fillStyle = '#fff'; // Lit window color
  // Add some randomness to window lights
  
  const cols = 4;
  const rows = 8;
  const padding = 10;
  const w = (512 - (cols + 1) * padding) / cols;
  const h = (512 - (rows + 1) * padding) / rows;

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      // 30% chance for window to be "off" (darker)
      const isOff = Math.random() > 0.7;
      ctx.fillStyle = isOff ? '#1e293b' : '#fef3c7'; // Dark blue or Warm yellow
      
      // Draw window pane
      ctx.fillRect(
        padding + i * (w + padding),
        padding + j * (h + padding),
        w,
        h
      );
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  
  return texture;
};

export const createRoadTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    // Asphalt
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, 512, 512);

    // Noise (Grain)
    for(let i=0; i<5000; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? '#475569' : '#1e293b';
        ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(50, 50);
    return texture;
}
