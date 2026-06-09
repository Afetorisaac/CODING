import React from 'react';
import { useStore } from '../../store/useStore';
import { X, Type, Palette, Volume2, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../layout/ToastContext';

interface SettingsSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsSidebar: React.FC<SettingsSidebarProps> = ({ isOpen, onClose }) => {
  const { user, updateSettings } = useStore();
  const { showToast } = useToast();
  const settings = user?.settings;

  const themes = [
    { id: 'default', name: 'Royal Purple', color: 'bg-purple-600', shadow: 'shadow-purple-500/20' },
    { id: 'deepPurple', name: 'Midnight Tech', color: 'bg-indigo-900', shadow: 'shadow-indigo-500/20' },
    { id: 'solarGold', name: 'Solar Gold', color: 'bg-amber-600', shadow: 'shadow-amber-500/20' },
    { id: 'midnightTech', name: 'Deep Space', color: 'bg-slate-900', shadow: 'shadow-slate-500/20' },
  ];

  const handleUpdate = async (updates: any) => {
    await updateSettings(updates);
    showToast('System configuration synchronized', 'success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#020617]/80 backdrop-blur-md z-[80]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-80 md:w-96 glass z-[90] p-10 border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        <Shield className="text-amber-400 w-6 h-6" />
                        OS Config
                    </h2>
                    <div className="h-1 w-12 bg-gold-gradient rounded-full mt-1" />
                </div>
                <button onClick={onClose} className="p-3 glass rounded-2xl text-white/40 hover:text-rose-500 transition-colors">
                    <X className="w-6 h-6" />
                </button>
            </div>

            <div className="flex-1 space-y-12 overflow-y-auto pr-4 custom-scrollbar">
                {/* Font Size */}
                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-2 glass rounded-lg text-amber-400">
                            <Type className="w-4 h-4" />
                        </div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Interface Scale</h3>
                    </div>
                    <div className="px-2">
                        <input 
                            type="range" 
                            min="12" 
                            max="24" 
                            value={settings?.fontSize || 16}
                            onChange={(e) => handleUpdate({ fontSize: parseInt(e.target.value) })}
                            className="w-full h-2 bg-white/5 rounded-full appearance-none cursor-pointer accent-amber-400 border border-white/10 shadow-inner"
                        />
                        <div className="flex justify-between mt-6 text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                            <span className={settings?.fontSize === 12 ? 'text-amber-400' : ''}>Stealth</span>
                            <span className={settings?.fontSize === 18 ? 'text-amber-400' : ''}>Standard</span>
                            <span className={settings?.fontSize === 24 ? 'text-amber-400' : ''}>Tactical</span>
                        </div>
                    </div>
                </section>

                {/* Themes */}
                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-2 glass rounded-lg text-amber-400">
                            <Palette className="w-4 h-4" />
                        </div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Visual Spectrum</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {themes.map(theme => (
                            <motion.button 
                                key={theme.id}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleUpdate({ theme: theme.id })}
                                className={`p-5 rounded-3xl border transition-all flex flex-col items-center gap-4 group ${settings?.theme === theme.id ? 'border-amber-400/50 bg-amber-400/10 shadow-lg shadow-amber-900/20' : 'border-white/5 bg-white/[0.01] hover:border-white/20'}`}
                            >
                                <div className={`w-10 h-10 rounded-2xl ${theme.color} ${theme.shadow} shadow-lg group-hover:rotate-12 transition-all`} />
                                <span className={`text-[10px] font-black uppercase tracking-widest ${settings?.theme === theme.id ? 'text-amber-400' : 'text-white/30'}`}>
                                    {theme.name}
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </section>

                {/* Ambient Sound */}
                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-2 glass rounded-lg text-amber-400">
                            <Volume2 className="w-4 h-4" />
                        </div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Acoustic Environment</h3>
                    </div>
                    <div className="space-y-3">
                        {['off', 'rain', 'waves', 'forest', 'lofi'].map(sound => (
                            <button 
                                key={sound}
                                onClick={() => handleUpdate({ ambientSound: sound })}
                                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl border transition-all ${settings?.ambientSound === sound ? 'border-amber-400/50 bg-amber-400/10 text-amber-400' : 'border-white/5 bg-white/[0.01] text-white/40 hover:text-white'}`}
                            >
                                <span className="text-[10px] font-black uppercase tracking-widest">{sound}</span>
                                {settings?.ambientSound === sound && <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />}
                            </button>
                        ))}
                    </div>
                </section>
            </div>

            <div className="mt-auto pt-10 border-t border-white/5 text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/10">
                    LAW-VIC CORE v4.0.26
                </p>
                <p className="text-[8px] font-bold text-white/5 mt-2 uppercase tracking-widest">Quantum Encryption Active</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

