import React, { useState } from 'react';
import { KeyboardConfig } from '../types';
import { generateBuildDescription } from '../services/geminiService';
import { Sparkles, ShoppingCart, Loader2, X, Info } from 'lucide-react';

interface GeminiBuilderProps {
  config: KeyboardConfig;
}

export const GeminiBuilder: React.FC<GeminiBuilderProps> = ({ config }) => {
  const [description, setDescription] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // To toggle AI modal

  const keycapPrice = (config.keycapAlpha.price + config.keycapMod.price) / 2 + 10;
  const totalPrice = Math.floor(
    config.caseOption.price + 
    config.switchOption.price + 
    keycapPrice + 
    config.cableOption.price
  );

  const handleGenerate = async () => {
    setIsOpen(true);
    if (!description) {
        setLoading(true);
        const desc = await generateBuildDescription(config);
        setDescription(desc);
        setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-4">
      
      {/* Main HUD Card */}
      <div className="flex items-center gap-4 bg-black/60 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-2xl">
        
        <div className="flex flex-col items-end px-2 border-r border-white/10 pr-4">
            <span className="text-[10px] text-zinc-400 font-mono uppercase">Итого</span>
            <span className="text-xl font-bold font-mono text-white tracking-tight">${totalPrice}</span>
        </div>

        <button 
            onClick={handleGenerate}
            className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-neon-pink transition-colors border border-white/5 hover:border-neon-pink/50 group"
            title="Спросить ИИ"
        >
            <Sparkles size={18} className="group-hover:scale-110 transition-transform" />
        </button>

        <button className="bg-cyber-600 hover:bg-cyber-500 text-white font-bold py-2 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-cyber-900/50 hover:shadow-cyber-500/30 active:scale-95">
          <span>КУПИТЬ</span>
          <ShoppingCart size={16} />
        </button>
      </div>

      {/* AI Modal / Popover */}
      {isOpen && (
        <div className="w-80 bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="bg-white/5 p-3 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center gap-2 text-neon-pink">
                    <Sparkles size={14} />
                    <span className="text-xs font-bold uppercase tracking-wider">AI Описание</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                    <X size={16} />
                </button>
            </div>
            
            <div className="p-4 min-h-[100px] flex items-center justify-center">
                {loading ? (
                    <div className="flex flex-col items-center gap-2 text-zinc-400">
                        <Loader2 className="animate-spin text-neon-pink" size={24} />
                        <span className="text-xs animate-pulse">Генерирую...</span>
                    </div>
                ) : (
                    <div className="space-y-3">
                         <p className="text-sm text-zinc-300 leading-relaxed font-mono">
                            {description || "Нажмите кнопку генерации, чтобы получить описание."}
                        </p>
                        <button 
                            onClick={() => { setDescription(null); handleGenerate(); }}
                            className="text-[10px] w-full py-2 border border-white/10 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                        >
                            Сгенерировать заново
                        </button>
                    </div>
                )}
            </div>
            
            {/* Mini Specs */}
            <div className="bg-black/40 p-3 text-[9px] font-mono text-zinc-500 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/5">
                <span>CASE: {config.caseOption.name}</span>
                <span>SW: {config.switchOption.name}</span>
                <span>KEY: {config.keycapAlpha.name}</span>
            </div>
        </div>
      )}

    </div>
  );
};