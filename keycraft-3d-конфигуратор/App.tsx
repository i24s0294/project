import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { Dices } from 'lucide-react';
import { KeyboardConfig } from './types';
import { CASE_OPTIONS, SWITCH_OPTIONS, KEYCAP_OPTIONS, CABLE_OPTIONS } from './constants';
import { Keyboard3D } from './components/Keyboard3D';
import { ConfigPanel } from './components/ConfigPanel';
import { GeminiBuilder } from './components/GeminiBuilder';
import { LoadingScreen } from './components/LoadingScreen';

const App: React.FC = () => {
  // Initial Default State
  const [config, setConfig] = useState<KeyboardConfig>({
    caseOption: CASE_OPTIONS[0],
    switchOption: SWITCH_OPTIONS[0],
    keycapAlpha: KEYCAP_OPTIONS[0], // Alpha keys
    keycapMod: KEYCAP_OPTIONS[0],   // Modifier keys
    cableOption: CABLE_OPTIONS[0]
  });

  const handleRandomize = () => {
    const random = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    
    // Optional: Animation or sound effect could be triggered here
    setConfig({
      caseOption: random(CASE_OPTIONS),
      switchOption: random(SWITCH_OPTIONS),
      keycapAlpha: random(KEYCAP_OPTIONS),
      keycapMod: random(KEYCAP_OPTIONS),
      cableOption: random(CABLE_OPTIONS),
    });
  };

  return (
    <div className="relative w-full h-screen bg-[#101012] overflow-hidden">
      
      {/* Global Loading Overlay */}
      <LoadingScreen />

      {/* 3D Canvas Area - Full Screen */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows camera={{ position: [0, 6, 8], fov: 40 }}>
          {/* Lighting Environment */}
          <ambientLight intensity={0.5} />
          <spotLight 
            position={[5, 10, 5]} 
            angle={0.4} 
            penumbra={1} 
            intensity={1.5} 
            castShadow 
            shadow-bias={-0.0001}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.5} color="#00f0ff" />
          <pointLight position={[5, 5, 5]} intensity={0.3} color="#ff00ff" />
          
          <Environment preset="city" />

          {/* The Object */}
          <Suspense fallback={null}>
            <Keyboard3D config={config} />
            
            {/* Desk Surface */}
             <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#1a1a1e" roughness={0.6} metalness={0.2} />
             </mesh>
          </Suspense>

          {/* Controls */}
          <OrbitControls 
            enablePan={false} 
            minPolarAngle={0} 
            maxPolarAngle={Math.PI / 2.1} 
            minDistance={4}
            maxDistance={15}
            autoRotate
            autoRotateSpeed={0.8}
          />
          
          {/* Soft contact shadows for extra grounding */}
          <ContactShadows position={[0, -0.59, 0]} opacity={0.6} scale={20} blur={2} far={4} color="#000000" />
        </Canvas>
      </div>

      {/* Top Left: Logo */}
      <div className="absolute top-6 left-8 z-10 pointer-events-none">
        <h1 className="text-2xl font-black italic tracking-tighter text-white uppercase drop-shadow-lg">
          KeyCraft <span className="text-cyber-500">3D</span>
        </h1>
        <p className="text-[10px] text-zinc-400 font-mono tracking-widest mt-1">ПРЕМИУМ КОНФИГУРАТОР</p>
      </div>

      {/* Top Right: Status & Actions (Gemini & Cart) */}
      <div className="absolute top-6 right-8 z-20">
        <GeminiBuilder config={config} />
      </div>

      {/* Bottom Center: Configuration Dock & Random Button */}
      <div className="absolute bottom-8 left-0 w-full z-20 pointer-events-none flex justify-center px-4">
         <div className="pointer-events-auto flex items-end gap-4 max-w-5xl w-full justify-center">
            
            <ConfigPanel config={config} setConfig={setConfig} />
            
            {/* Random Button - "I'm Feeling Lucky" */}
            <button 
              onClick={handleRandomize}
              className="group relative mb-4 p-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 hover:border-cyber-500 hover:bg-cyber-500/10 text-zinc-400 hover:text-cyber-500 transition-all duration-300 shadow-xl hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:-translate-y-1 active:scale-95 flex-shrink-0"
              title="Мне повезёт!"
            >
              <Dices size={24} className="group-hover:rotate-180 transition-transform duration-500" />
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
                Мне повезёт
              </span>
            </button>
            
         </div>
      </div>

    </div>
  );
};

export default App;