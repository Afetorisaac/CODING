import React from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Circle, ArrowRight, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskStatusPage: React.FC<{ status: 'completed' | 'pending' }> = ({ status }) => {
  const navigate = useNavigate();
  const tasks = useStore(state => state.tasks);
  const filteredTasks = tasks.filter(t => status === 'completed' ? t.completed : !t.completed);

  return (
    <div className="min-h-screen bg-deep pb-20">
        <div className="max-w-5xl mx-auto p-6 md:p-12 relative z-10">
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
                    {status === 'completed' ? 'Mission' : 'Pending'}{' '}
                    <span className="text-gold">{status === 'completed' ? 'Success' : 'Operations'}</span>
                </motion.h1>
                <div className="h-1.5 w-32 bg-gold-gradient rounded-full mb-6" />
                <p className="text-white/20 font-black uppercase tracking-[0.4em] text-xs">
                    {status === 'completed' ? 'Database of finalized strategic objectives' : 'Operational queue for scheduled deployment'}
                </p>
            </header>

            <div className="space-y-6">
                {filteredTasks.map((t, idx) => (
                    <motion.div 
                        key={t.id} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.01, x: 8 }}
                        onClick={() => navigate(`/tasks/edit/${t.id}`)}
                        className="glass rounded-[2.5rem] p-8 border-white/5 flex items-center justify-between group cursor-pointer shadow-xl bg-white/[0.01]"
                    >
                        <div className="flex items-center gap-8">
                            <div className={`p-5 rounded-[1.5rem] glass border-white/10 ${t.completed ? 'text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'text-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.2)]'}`}>
                                {t.completed ? <CheckCircle2 className="w-8 h-8" /> : <Shield className="w-8 h-8" />}
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight group-hover:text-amber-400 transition-colors">{t.title}</h2>
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{t.day} • {t.time}</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500/50">{t.priority} Priority</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-400/50">{t.category}</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 glass rounded-2xl text-white/10 group-hover:text-amber-400 group-hover:bg-white/5 transition-all">
                            <ArrowRight size={24} />
                        </div>
                    </motion.div>
                ))}
                
                {filteredTasks.length === 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-40 glass rounded-[3rem] border-white/5 bg-white/[0.01]"
                    >
                        <Shield className="w-16 h-16 text-white/5 mx-auto mb-8" />
                        <p className="text-white/10 uppercase tracking-[0.6em] font-black text-xs italic">
                            {status === 'completed' ? 'No Successful Missions Logged' : 'No Operations Currently Pending'}
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    </div>
  );
};

export default TaskStatusPage;

