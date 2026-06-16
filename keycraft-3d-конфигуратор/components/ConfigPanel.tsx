import React, { useState } from 'react';
import { PartType, KeyboardConfig } from '../types';
import { CASE_OPTIONS, SWITCH_OPTIONS, KEYCAP_OPTIONS, CABLE_OPTIONS } from '../constants';
import { Keyboard, Cpu, Type, MousePointer2, Cable, ChevronRight, Zap, GripHorizontal } from 'lucide-react';

interface ConfigPanelProps {
  config: KeyboardConfig;
  setConfig: React.Dispatch<React.SetStateAction<KeyboardConfig>>;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig }) => {
  const [activeTab, setActiveTab] = useState<PartType>(PartType.CASE);

  const tabs = [
    { id: PartType.CASE, icon: <Keyboard size={18} />, label: 'Корпус' },
    { id: PartType.SWITCH, icon: <Cpu size={18} />, label: 'Свитчи' },
    { id: PartType.KEYCAP_ALPHA, icon: <Type size={18} />, label: 'Буквы' },
    { id: PartType.KEYCAP_MOD, icon: <MousePointer2 size={18} />, label: 'Моды' },
    { id: PartType.CABLE, icon: <Cable size={18} />, label: 'Кабель' },
  ];

  const getActiveOptions = () => {
    switch (activeTab) {
      case PartType.CASE: return CASE_OPTIONS;
      case PartType.SWITCH: return SWITCH_OPTIONS;
      case PartType.KEYCAP_ALPHA: return KEYCAP_OPTIONS;
      case PartType.KEYCAP_MOD: return KEYCAP_OPTIONS;
      case PartType.CABLE: return CABLE_OPTIONS;
      default: return [];
    }
  };

  const activeOptions = getActiveOptions();

  const handleOptionSelect = (opt: any) => {
    switch (activeTab) {
        case PartType.CASE: setConfig({ ...config, caseOption: opt }); break;
        case PartType.SWITCH: setConfig({ ...config, switchOption: opt }); break;
        case PartType.KEYCAP_ALPHA: setConfig({ ...config, keycapAlpha: opt }); break;
        case PartType.KEYCAP_MOD: setConfig({ ...config, keycapMod: opt }); break;
        case PartType.CABLE: setConfig({ ...config, cableOption: opt }); break;
    }
  };

  const isSelected = (id: string) => {
      switch (activeTab) {
        case PartType.CASE: return config.caseOption.id === id;
        case PartType.SWITCH: return config.switchOption.id === id;
        case PartType.KEYCAP_ALPHA: return config.keycapAlpha.id === id;
        case PartType.KEYCAP_MOD: return config.keycapMod.id === id;
        case PartType.CABLE: return config.cableOption.id === id;
        default: return false;
    }
  }

  return (
    <div className="flex flex-col gap-4">
      
      {/* Category Tabs (Pills) */}
      <div className="flex justify-center gap-2">
        {tabs.map((tab) => (
            <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border transition-all duration-300 ${
                activeTab === tab.id 
                ? 'bg-white/10 border-cyber-500 text-white shadow-[0_0_15px_rgba(0,240,255,0.3)]' 
                : 'bg-black/40 border-white/5 text-zinc-400 hover:bg-black/60 hover:text-white hover:scale-105 active:scale-95'
            }`}
            >
            {tab.icon}
            <span className="text-xs font-bold uppercase tracking-wide">{tab.label}</span>
            </button>
        ))}
      </div>

      {/* Options Dock */}
      <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl overflow-x-auto">
        <div className="flex gap-4 min-w-max">
            {activeOptions.map((opt: any) => (
                <OptionCard 
                    key={opt.id}
                    active={isSelected(opt.id)}
                    onClick={() => handleOptionSelect(opt)}
                    data={opt}
                    type={activeTab}
                />
            ))}
        </div>
      </div>

    </div>
  );
};

const OptionCard = ({ active, onClick, data, type }: any) => {
    return (
        <button 
            onClick={onClick}
            className={`group relative flex flex-col items-center gap-3 p-3 rounded-xl min-w-[120px] transition-all duration-300 border ease-out ${
                active 
                ? 'bg-white/10 border-cyber-500 scale-105 shadow-[0_0_20px_rgba(0,240,255,0.2)] z-10' 
                : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 hover:shadow-[0_10px_20px_-5px_rgba(0,0,0,0.5)] hover:scale-[1.02]'
            }`}
        >
            {/* Visual Preview */}
            <div className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center relative border border-white/10 overflow-hidden transition-transform duration-300 group-hover:rotate-12 ${active ? 'ring-2 ring-cyber-500 ring-offset-2 ring-offset-black' : ''}`} style={{ backgroundColor: data.color }}>
                 {/* Text Color Preview for Keycaps */}
                 {(type === PartType.KEYCAP_ALPHA || type === PartType.KEYCAP_MOD) && (
                     <span style={{ color: data.textColor }} className="font-bold text-lg">A</span>
                 )}
                 {/* Switch Preview */}
                 {type === PartType.SWITCH && (
                     <div className="w-4 h-4 bg-[#e0e0e0] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-sm shadow-sm" />
                 )}
                 {/* Cable Preview Icon */}
                 {type === PartType.CABLE && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/50">
                        {data.type === 'Coiled' ? <Zap size={20} /> : <GripHorizontal size={20} />}
                    </div>
                 )}
            </div>

            {/* Info */}
            <div className="text-center">
                <div className={`text-xs font-bold transition-colors ${active ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>
                    {data.name}
                </div>
                
                {/* Specific details for cables */}
                {type === PartType.CABLE && (
                    <div className="text-[9px] text-zinc-500 mt-0.5 group-hover:text-zinc-400 transition-colors">
                        {data.connector}
                    </div>
                )}

                {data.price > 0 && (
                    <div className="text-[10px] text-zinc-500 font-mono mt-1 group-hover:text-cyber-500 transition-colors">
                        +${data.price}
                    </div>
                )}
            </div>
            
            {active && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyber-500 shadow-[0_0_10px_#00f0ff]" />
            )}
        </button>
    )
}