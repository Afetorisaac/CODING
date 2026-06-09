import React from 'react';
import { usePomodoro } from '../store/usePomodoro';
import { X, Play, Pause, RotateCcw, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PomodoroOverlay: React.FC = () => {
  const { 
    timeLeft, isRunning, isBreak, currentTask, 
    start, pause, reset, focusTime, breakTime
  } = usePomodoro();

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const displayTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  
  const total = (isBreak ? breakTime : focusTime) * 60;
  const progress = (timeLeft / total) * 100;

  if (currentTask === null) return null;

  return (
    <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-[#020617]/95 backdrop-blur-3xl z-[1000] flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass rounded-[4rem] p-12 md:p-20 text-center max-w-[600px] w-full relative shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/5 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gold-gradient" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-400/10 blur-[100px] rounded-full" />
        
        <div className="flex flex-col items-center mb-12 relative z-10">
            <div className={`flex items-center gap-3 px-6 py-2 rounded-full border mb-8 ${isBreak ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' : 'border-amber-500/30 bg-amber-500/5 text-amber-400'}`}>
                <Shield size={14} className={isRunning ? 'animate-pulse' : ''} />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">
                    {isBreak ? 'Regeneration Protocol' : 'Focus Mode Engaged'}
                </span>
            </div>
            
            <div className="text-9xl md:text-[12rem] font-black tracking-tighter tabular-nums text-white leading-none drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                {displayTime}
            </div>
        </div>
        
        <div className="relative h-2 w-full bg-white/5 rounded-full mb-16 overflow-hidden border border-white/5 p-0.5">
          <motion.div 
            initial={{ width: '100%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "linear" }}
            className={`h-full rounded-full relative ${isBreak ? 'bg-emerald-500' : 'bg-gold-gradient'}`}
          >
            <div className="absolute inset-0 bg-white/20 blur-sm mix-blend-overlay" />
          </motion.div>
        </div>

        <div className="mb-16 relative z-10">
            <p className="text-white/20 font-black tracking-[0.4em] uppercase text-[10px] mb-2">Current Objective</p>
            <h4 className="text-2xl font-bold text-white tracking-tight">{currentTask}</h4>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => isRunning ? pause() : start()}
            className={`w-full sm:flex-1 py-8 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl flex items-center justify-center gap-3 transition-all ${isRunning ? 'bg-white/5 text-white border border-white/10' : 'bg-gold-gradient text-[#020617] shadow-amber-900/40'}`}
          >
            {isRunning ? <Pause size={20} /> : <Play size={20} />}
            {isRunning ? 'Interrupt' : 'Initialize'}
          </motion.button>
          
          <div className="flex gap-4 w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={reset}
              className="flex-1 sm:px-12 py-8 glass rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white/5 transition-all border-white/10 text-white/60 flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              Reset
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => usePomodoro.setState({ currentTask: null, isRunning: false })}
              className="p-8 glass rounded-[2.5rem] text-rose-500/60 hover:text-rose-400 transition-all border-white/10 bg-rose-500/5"
            >
              <X className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PomodoroOverlay;
