import { useGameStore } from "../../store";

export const StartScreen = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm text-white">
      <h1 className="text-6xl font-black text-pink-500 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)] stroke-white mb-8" style={{ WebkitTextStroke: '2px white' }}>
        COUNTER SPLASH
      </h1>
      
      <div className="bg-white/10 p-8 rounded-2xl border-2 border-white/20 backdrop-blur-md max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4 text-yellow-400">HOW TO PLAY</h2>
        
        <div className="grid grid-cols-2 gap-4 text-left mb-8 text-sm font-bold tracking-wide">
          <div className="flex items-center gap-2">
            <span className="bg-gray-800 p-2 rounded text-xs">WASD</span>
            <span>MOVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-gray-800 p-2 rounded text-xs">MOUSE</span>
            <span>LOOK</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-gray-800 p-2 rounded text-xs">L-CLICK</span>
            <span>SHOOT WATER</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-gray-800 p-2 rounded text-xs">R-CLICK</span>
            <span>BALLOON</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-gray-800 p-2 rounded text-xs">SPACE</span>
            <span>JUMP</span>
          </div>
        </div>

        <button 
          onClick={onStart}
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white text-2xl font-black py-4 px-12 rounded-full transform transition-all hover:scale-105 hover:rotate-1 shadow-xl"
        >
          START GAME 🔫
        </button>
      </div>
    </div>
  );
};
