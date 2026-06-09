import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Save, Trash2, Target, Clock, Zap, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../../components/layout/ToastContext';

const EditTaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useStore();
  const { showToast } = useToast();
  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      setFormData(task);
    } else if (tasks.length > 0) {
      navigate('/');
    }
  }, [id, tasks, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (id && formData) {
      try {
          const { id: _, userId: __, ...updates } = formData;
          await updateTask(id, updates);
          showToast('Objective parameters reconfigured successfully', 'success');
          navigate('/');
      } catch (error) {
          showToast('Failed to reconfigure objective protocol', 'error');
      }
    }
  };

  const handleDelete = async () => {
    if (id && window.confirm('Are you sure you want to terminate this objective?')) {
      try {
          await deleteTask(id);
          showToast('Objective terminated and purged from system', 'warning');
          navigate('/');
      } catch (error) {
          showToast('Failed to terminate objective', 'error');
      }
    }
  };

  if (!formData) return null;

  return (
    <div className="min-h-screen bg-deep py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-12">
            <motion.button 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate(-1)} 
                className="flex items-center gap-3 text-white/40 hover:text-amber-400 transition group glass px-6 py-3 rounded-2xl border-white/5"
            >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-black uppercase tracking-[0.3em] text-[10px]">Back to Mission Control</span>
            </motion.button>
            <motion.button 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={handleDelete} 
                className="flex items-center gap-3 text-rose-500/60 hover:text-rose-500 transition group glass px-6 py-3 rounded-2xl border-white/5"
            >
                <Trash2 className="w-4 h-4" />
                <span className="font-black uppercase tracking-[0.3em] text-[10px]">Terminate Task</span>
            </motion.button>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-[3.5rem] p-10 md:p-16 border-white/5 shadow-2xl relative overflow-hidden bg-white/[0.01]"
        >
            <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/5 blur-[120px] -mr-48 -mt-48 pointer-events-none" />
            
            <header className="mb-12 relative z-10">
                <div className="flex items-center gap-4 mb-4">
                    <Target className="text-amber-400 w-8 h-8" />
                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Reconfigure</h1>
                </div>
                <div className="h-1.5 w-24 bg-gold-gradient rounded-full" />
                <p className="mt-4 text-white/20 font-black uppercase tracking-[0.3em] text-[10px]">Adjusting strategic parameters for objective: {formData.id.slice(0, 8)}</p>
            </header>
            
            <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                <div className="space-y-4">
                    <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2">
                        <Shield size={12} className="text-amber-500/50" />
                        Objective Title
                    </label>
                    <input 
                        required
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-3xl p-6 text-xl text-white focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.04] transition-all placeholder:text-white/5 shadow-inner"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2">
                            <Clock size={12} className="text-amber-500/50" />
                            Temporal Window (Day)
                        </label>
                        <select 
                            value={formData.day}
                            onChange={e => setFormData({ ...formData, day: e.target.value })}
                            className="w-full bg-white/[0.02] border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.04] transition-all appearance-none cursor-pointer shadow-inner"
                        >
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                                <option key={d} value={d} className="bg-slate-900">{d}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2">
                            <Clock size={12} className="text-amber-500/50" />
                            Deployment Time
                        </label>
                        <input 
                            value={formData.time}
                            onChange={e => setFormData({ ...formData, time: e.target.value })}
                            className="w-full bg-white/[0.02] border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.04] transition-all shadow-inner"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2">
                            <Zap size={12} className="text-amber-500/50" />
                            Strategic Domain
                        </label>
                        <select 
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            className="w-full bg-white/[0.02] border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.04] transition-all appearance-none cursor-pointer shadow-inner"
                        >
                            {['Hacking', 'Finance', 'Design', 'Spiritual'].map(c => (
                                <option key={c} value={c} className="bg-slate-900">{c}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2">
                            <Zap size={12} className="text-amber-500/50" />
                            Eisenhower Priority
                        </label>
                        <select 
                            value={formData.priority}
                            onChange={e => setFormData({ ...formData, priority: e.target.value as any })}
                            className="w-full bg-white/[0.02] border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.04] transition-all appearance-none cursor-pointer shadow-inner"
                        >
                            <option value="Q1" className="bg-slate-900">Q1: Critical & Immediate</option>
                            <option value="Q2" className="bg-slate-900">Q2: Strategic Growth</option>
                            <option value="Q3" className="bg-slate-900">Q3: Operational Friction</option>
                            <option value="Q4" className="bg-slate-900">Q4: System Noise</option>
                        </select>
                    </div>
                </div>

                <motion.button 
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-8 bg-gold-gradient rounded-[2.5rem] text-[#020617] font-black uppercase tracking-[0.3em] text-xs shadow-2xl shadow-amber-900/40 flex items-center justify-center gap-4 mt-8"
                >
                    <Save className="w-6 h-6" />
                    Commit Parameter Updates
                </motion.button>
            </form>
        </motion.div>
      </div>
    </div>
  );
};

export default EditTaskPage;
