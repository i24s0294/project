import React, { useState, useEffect } from 'react';
import { useProgress } from '@react-three/drei';

export const LoadingScreen: React.FC = () => {
  const { active } = useProgress();
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [statusText, setStatusText] = useState("Инициализация системы...");

  useEffect(() => {
    // Simulation interval
    const interval = setInterval(() => {
      setPercent((prev) => {
        // 1. If we reached 100% and real loading is done (active=false), stop.
        if (prev >= 100) {
          if (!active) {
            clearInterval(interval);
            setTimeout(() => setVisible(false), 600); // Small delay before fade out
            return 100;
          }
          return 100; // Wait for real loading if simulation finished early
        }

        // 2. Logic for incrementing simulated progress
        // Go fast at first, slow down at the end to "wait" for data
        const increment = Math.random() * 1.5 + 0.5; 
        const next = prev + increment;

        // Change text based on progress
        if (next > 20 && next < 40) setStatusText("Загрузка 3D геометри...");
        if (next > 40 && next < 60) setStatusText("Компиляция шейдеров...");
        if (next > 60 && next < 80) setStatusText("Калибровка RGB подсветки...");
        if (next > 80) setStatusText("Синхронизация с ИИ модулем...");
        if (next >= 98) setStatusText("Запуск KeyCraft OS...");

        // If real loading is still active, stall at 95%
        if (active && next > 95) return 95;

        return next > 100 ? 100 : next;
      });
    }, 40); // 40ms * 100 steps ~= 4 seconds approx

    return () => clearInterval(interval);
  }, [active]);

  if (!visible) return null;

  return (
    <div 
      className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#101012] transition-opacity duration-1000 ${
        visible && percent < 100 ? 'opacity-100' : (visible ? 'opacity-100' : 'opacity-0 pointer-events-none')
      }`}
    >
      <div className="relative flex flex-col items-center gap-6 p-10 w-full max-w-md">
        
        {/* Animated Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

        {/* Logo */}
        <div className="text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500 uppercase drop-shadow-2xl z-10 scale-100 transition-transform duration-500">
          KeyCraft <span className="text-cyber-500 animate-pulse">3D</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1 bg-zinc-900/50 rounded-full overflow-hidden relative border border-white/5 z-10">
           {/* Animated Bar */}
           <div 
             className="h-full bg-gradient-to-r from-cyber-600 to-neon-pink shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-75 ease-linear"
             style={{ width: `${percent}%` }}
           />
        </div>

        {/* Status Text & Percentage */}
        <div className="flex w-full justify-between items-center z-10">
            <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-cyber-500 rounded-full animate-ping" />
                <div className="font-mono text-[10px] text-zinc-400 tracking-widest uppercase truncate max-w-[200px]">
                    {statusText}
                </div>
            </div>
            <div className="font-mono text-xs font-bold text-white tabular-nums">
                {Math.floor(percent)}%
            </div>
        </div>
        
        {/* Decorative Code Lines */}
        <div className="absolute -bottom-16 left-0 right-0 flex justify-center opacity-30">
            <div className="flex flex-col items-center gap-1 text-[8px] text-cyber-500 font-mono">
                <span>0xAF2399... OK</span>
                <span>LOADING ASSETS... OK</span>
            </div>
        </div>

      </div>
      
      {/* Footer Decoration */}
      <div className="absolute bottom-10 font-mono text-[10px] text-zinc-700 tracking-[0.3em] uppercase animate-pulse">
        System Initialization
      </div>
    </div>
  );
};