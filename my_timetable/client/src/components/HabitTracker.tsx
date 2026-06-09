import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Plus, CheckCircle2, Flame, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from './layout/ToastContext';

export const HabitTracker: React.FC = () => {
  const { habits, addHabit, markHabitDone } = useStore();
  const { showToast } = useToast();
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;
    await addHabit(newHabitTitle, 'daily');
    showToast('New ritual forged in system memory', 'success');
    setNewHabitTitle('');
    setIsAdding(false);
  };

  const isToday = (dateStr?: string) => {
    if (!dateStr) return false;
    const lastDone = new Date(dateStr);
    const today = new Date();
    return lastDone.toDateString() === today.toDateString();
  };

  const handleMarkDone = async (id: string, title: string) => {
    await markHabitDone(id);
    showToast(`Ritual synchronized: ${title}! +10 XP`, 'success');
  };

  return (
    <div className="glass rounded-[3rem] p-8 md:p-10 border-white/5 h-full flex flex-col bg-white/[0.01] shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 blur-[80px] -mr-20 -mt-20 pointer-events-none" />
      
      <div className="flex justify-between items-center mb-10 relative z-10">
        <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            <Sparkles className="text-emerald-400 w-6 h-6" />
            Habit Forge
        </h2>
        <motion.button 
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsAdding(!isAdding)}
            className={`p-2 rounded-xl transition-all ${isAdding ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'glass text-emerald-400 border-white/10'}`}
        >
            <Plus className={`w-5 h-5 transition-transform duration-500 ${isAdding ? 'rotate-45' : ''}`} />
        </motion.button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleAdd} 
            className="mb-8 overflow-hidden relative z-10"
          >
              <input 
                  autoFocus
                  value={newHabitTitle}
                  onChange={e => setNewHabitTitle(e.target.value)}
                  placeholder="Declare a new ritual..."
                  className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.04] transition-all text-sm shadow-inner"
              />
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-4 flex-grow overflow-y-auto pr-2 custom-scrollbar relative z-10">
        {habits.map(habit => (
            <motion.div 
                key={habit.id} 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4 }}
                className={`glass p-5 rounded-3xl border-white/5 flex items-center justify-between group transition-all bg-white/[0.01] shadow-lg ${isToday(habit.lastDone) ? 'bg-emerald-500/[0.08] border-emerald-500/30 ring-1 ring-emerald-500/20' : ''}`}
            >
                <div className="flex items-center gap-4">
                    <motion.button 
                        whileTap={{ scale: 0.9 }}
                        disabled={isToday(habit.lastDone)}
                        onClick={() => handleMarkDone(habit.id, habit.title)}
                        className={`p-3 rounded-2xl transition-all border ${isToday(habit.lastDone) ? 'bg-emerald-500 text-[#020617] border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'glass text-white/20 border-white/5 hover:text-emerald-400 hover:bg-emerald-400/10'}`}
                    >
                        <CheckCircle2 className="w-5 h-5" />
                    </motion.button>
                    <div>
                        <h3 className={`font-black text-sm transition-all uppercase tracking-tight ${isToday(habit.lastDone) ? 'text-white' : 'text-white/60'}`}>{habit.title}</h3>
                        <div className="flex items-center gap-3 mt-1.5">
                            <div className="flex items-center gap-1.5">
                                <Flame className={`w-3 h-3 ${habit.streak > 0 ? 'text-orange-400' : 'text-white/10'}`} />
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/30">{habit.streak} Day Streak</span>
                            </div>
                            <div className="w-[1px] h-2 bg-white/10" />
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-3 h-3 text-white/10" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/30">{habit.frequency}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        ))}
        {habits.length === 0 && !isAdding && (
            <div className="text-center py-24">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                    <Flame className="w-6 h-6 text-white/10" />
                </div>
                <p className="text-white/10 uppercase tracking-[0.5em] font-black text-[10px]">No Rituals Established</p>
            </div>
        )}
      </div>
    </div>
  );
};

