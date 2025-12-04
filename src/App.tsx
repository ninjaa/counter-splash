import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sky, Environment, KeyboardControls, PointerLockControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { Level } from './components/Level'
import { Player } from './components/Player'
import { Weapon } from './components/Weapon'
import { useGameStore } from './store'
import { Effects } from './components/Effects'
import { StartScreen } from './components/UI/StartScreen'

const UI = () => {
  const water = useGameStore((state) => state.water)
  const maxWater = useGameStore((state) => state.maxWater)
  const balloons = useGameStore((state) => state.balloons)
  const score = useGameStore((state) => state.score)

  return (
    <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end gap-2 text-white font-black tracking-wider pointer-events-none">
      <div className="text-4xl drop-shadow-lg text-yellow-400">SCORE: {score}</div>
      <div className="flex items-center gap-4">
         <div className="flex flex-col items-end">
            <span className="text-2xl text-purple-400 drop-shadow-md">BALLOONS</span>
            <span className="text-5xl">{balloons}</span>
         </div>
         <div className="flex flex-col items-end">
            <span className="text-2xl text-blue-400 drop-shadow-md">WATER</span>
            <div className="w-48 h-8 bg-gray-800 rounded-full overflow-hidden border-2 border-white">
              <div 
                className="h-full bg-blue-500 transition-all duration-200" 
                style={{ width: `${(water / maxWater) * 100}%` }}
              />
            </div>
         </div>
      </div>
    </div>
  )
}

function App() {
  const [started, setStarted] = useState(false)
  const keyboardMap = [
    { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
    { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
    { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
    { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
    { name: 'jump', keys: ['Space'] },
  ]

  return (
    <KeyboardControls map={keyboardMap}>
      <div className="h-screen w-full bg-blue-200 cursor-none">
        {!started && <StartScreen onStart={() => setStarted(true)} />}

        <div className="absolute top-0 left-0 z-10 p-4 pointer-events-none">
          <h1 className="text-4xl font-black text-pink-500 drop-shadow-lg stroke-white" style={{ WebkitTextStroke: '2px white' }}>
            COUNTER SPLASH
          </h1>
        </div>
        
        {/* CROSSHAIR */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="w-2 h-2 bg-white rounded-full ring-2 ring-black/20" />
        </div>

        {/* HUD */}
        <UI />

        <Canvas shadows camera={{ position: [0, 5, 15], fov: 50 }}>
          <fog attach="fog" args={['#bae6fd', 0, 40]} /> 
          <Sky sunPosition={[100, 20, 100]} />
          <Environment preset="city" />
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} castShadow intensity={1.5} />
          
          <Physics gravity={[0, -9.81, 0]}>
            <Level />
            <Player />
            <Weapon />
          </Physics>
          
          {/* <Effects /> - Disabled due to crash */}
          {started && <PointerLockControls />}
        </Canvas>
      </div>
    </KeyboardControls>
  )
}

export default App
