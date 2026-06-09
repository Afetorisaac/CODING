import React from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Target, AlertCircle, Clock, Coffee, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../components/layout/ToastContext';

const EisenhowerMatrix: React.FC = () => {
  const navigate = useNavigate();
  const { tasks, habits, markHabitDone } = useStore();
  const { showToast } = useToast();

  const quadrants = [
    { id: 'Q1', title: 'Critical & Immediate', color: 'text-rose-500', icon: Target, desc: 'Execute Now', gradient: 'from-rose-500/20 to-transparent' },
    { id: 'Q2', title: 'Strategic Growth', color: 'text-amber-400', icon: Sparkles, desc: 'Optimize', gradient: 'from-amber-400/20 to-transparent' },
    { id: 'Q3', title: 'Operational Friction', color: 'text-cyan-400', icon: Clock, desc: 'Delegate', gradient: 'from-cyan-400/20 to-transparent' },
    { id: 'Q4', title: 'System Noise', color: 'text-white/40', icon: Coffee, desc: 'Eliminate', gradient: 'from-white/20 to-transparent' }
  ];

  const handleMarkHabit = async (id: string, title: string) => {
    await markHabitDone(id);
    showToast(`Habit Protocol: ${title} synchronized! +10 XP`, 'success');
  };

  return (
    <div className="min-h-screen bg-deep pb-20">
        <div className="max-w-7xl mx-auto p-6 md:p-12 relative z-10">
            <motion.button 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate(-1)} 
                className="flex items-center gap-3 text-white/40 hover:text-amber-400 mb-12 transition group glass px-6 py-3 rounded-2xl border-white/5"
            >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-black uppercase tracking-[0.3em] text-[10px]">Back to Mission Control</span>
            </motion.button>

            <header className="mb-16">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-2xl"
                >
                    Strategic <span className="text-gold">Matrix</span>
                </motion.h1>
                <div className="h-1.5 w-32 bg-gold-gradient rounded-full mb-6" />
                <p className="text-white/20 font-black uppercase tracking-[0.4em] text-xs">Eisenhower Decision Matrix & Routine Alignment</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[900px]">
                {quadrants.map((q, idx) => (
                    <motion.div 
                        key={q.id} 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass rounded-[3.5rem] p-10 border-white/5 flex flex-col group overflow-hidden relative shadow-2xl bg-white/[0.01]"
                    >
                        <div className={`absolute top-0 right-0 w-64 h-64 blur-[120px] -mr-32 -mt-32 opacity-10 group-hover:opacity-20 transition-opacity bg-gradient-to-br ${q.gradient}`} />
                        
                        <div className="flex justify-between items-start mb-10 relative z-10">
                            <div className="flex items-center gap-6">
                                <div className={`p-5 rounded-[1.5rem] glass border-white/10 ${q.color} shadow-xl`}>
                                    <q.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-1">{q.title}</h2>
                                    <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${q.color}`}>{q.desc}</span>
                                </div>
                            </div>
                            <span className="text-6xl font-black text-white/5 uppercase italic tracking-tighter">{q.id}</span>
                        </div>

                        <div className="flex-grow overflow-y-auto pr-4 custom-scrollbar space-y-4 relative z-10">
                            {/* Habits Integration */}
                            {habits.filter(h => h.priority === q.id).map(h => (
                                <motion.div 
                                    key={h.id} 
                                    whileHover={{ x: 8 }}
                                    className="p-6 rounded-3xl glass border-emerald-500/20 bg-emerald-500/5 transition-all flex justify-between items-center group/item shadow-lg"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-1.5 h-10 rounded-full bg-emerald-500/50" />
                                        <div>
                                            <p className="text-sm font-black text-white uppercase tracking-wider mb-1 flex items-center gap-2">
                                                {h.title}
                                                <span className="text-[8px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">ROUTINE</span>
                                            </p>
                                            <span className="text-[9px] font-bold text-emerald-400/60 uppercase tracking-widest">Streak: {h.streak} days • {h.frequency}</span>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleMarkHabit(h.id, h.title)}
                                        className="p-3 glass rounded-2xl text-emerald-400 hover:bg-emerald-500 hover:text-[#020617] transition-all border-emerald-500/20"
                                    >
                                        <CheckCircle2 size={20} />
                                    </button>
                                </motion.div>
                            ))}

                            {/* Tasks */}
                            {tasks.filter(t => t.priority === q.id).map(t => (
                                <motion.div 
                                    key={t.id} 
                                    whileHover={{ x: 8 }}
                                    onClick={() => navigate(`/tasks/edit/${t.id}`)}
                                    className={`p-6 rounded-3xl glass border-white/5 hover:border-amber-500/30 hover:bg-white/5 transition-all cursor-pointer flex justify-between items-center group/item shadow-lg ${t.completed ? 'opacity-30 grayscale' : ''}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-1.5 h-10 rounded-full ${t.completed ? 'bg-white/10' : q.id === 'Q1' ? 'bg-rose-500' : q.id === 'Q2' ? 'bg-amber-400' : 'bg-white/20'}`} />
                                        <div>
                                            <p className="text-sm font-bold text-white mb-1">{t.title}</p>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-white/20">{t.day} • {t.time} • {t.category}</span>
                                        </div>
                                    </div>
                                    <div className={`w-3 h-3 rounded-full ${t.completed ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : q.id === 'Q1' ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-white/10'}`} />
                                </motion.div>
                            ))}

                            {tasks.filter(t => t.priority === q.id).length === 0 && habits.filter(h => h.priority === q.id).length === 0 && (
                                <div className="h-full flex flex-col items-center justify-center py-20 opacity-20">
                                    <AlertCircle className="w-12 h-12 mb-4" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] italic">Operational Silence</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default EisenhowerMatrix;

