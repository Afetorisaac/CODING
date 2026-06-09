import React from 'react';
import type { Task } from '../types';
import { Check, Clock, Edit, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onStartPomodoro: (taskName: string) => void;
  onEdit: (task: Task) => void;
  isActive: boolean;
}

const typeColors: Record<string, string> = {
  spiritual: 'from-emerald-400 to-cyan-500',
  lecture: 'from-blue-500 to-indigo-600',
  review: 'from-purple-500 to-rose-500',
  skill: 'from-amber-400 to-orange-600',
  hacking: 'from-red-500 to-purple-600'
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onStartPomodoro, onEdit, isActive }) => {
  const energyColor = task.energy === 'High' ? 'text-rose-400 border-rose-500/20 bg-rose-500/5' : 
                      (task.energy === 'Mid' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' : 
                      'text-emerald-400 border-emerald-500/20 bg-emerald-500/5');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01, x: 4 }}
      className={`relative p-1 rounded-[2rem] transition-all duration-500 ${isActive ? 'bg-gradient-to-r from-amber-500/40 via-purple-500/40 to-transparent' : 'bg-transparent'}`}
    >
      <div 
        className={`glass-card p-6 rounded-[1.9rem] flex items-center justify-between group cursor-pointer border-white/5 ${task.completed ? 'opacity-40 grayscale-[0.5]' : ''}`}
        onClick={() => onToggle(task.id)}
      >
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className={`w-1.5 h-12 rounded-full bg-gradient-to-b shadow-[0_0_15px_rgba(255,255,255,0.1)] ${typeColors[task.type.toLowerCase()] || 'from-slate-500 to-slate-700'}`} />
            {isActive && (
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-1 -left-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-[#020617] z-10" 
                />
            )}
          </div>
          
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{task.time}</span>
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border ${energyColor}`}>
                <Zap size={10} fill="currentColor" />
                <span className="text-[8px] font-black uppercase tracking-widest">{task.energy}</span>
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-white/20 px-2 py-0.5 rounded-lg border border-white/5 bg-white/5">{task.type}</span>
            </div>
            <h3 className={`text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors ${task.completed ? 'line-through' : ''}`}>
                {task.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!task.completed && (
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => { e.stopPropagation(); onStartPomodoro(task.title); }}
              className="p-3 glass rounded-2xl text-amber-400 hover:bg-amber-400 hover:text-[#020617] transition-all lg:opacity-0 lg:group-hover:opacity-100"
            >
              <Clock className="w-5 h-5" />
            </motion.button>
          )}
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); onEdit(task); }}
            className="p-3 glass rounded-2xl text-white/40 hover:text-white transition-all lg:opacity-0 lg:group-hover:opacity-100"
          >
            <Edit className="w-5 h-5" />
          </motion.button>
          
          <div className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 ${task.completed ? 'bg-amber-400 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.4)]' : 'border-white/10 group-hover:border-amber-500/50'}`}>
            {task.completed ? (
                <Check className="w-6 h-6 text-[#020617]" strokeWidth={4} />
            ) : (
                <div className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-amber-500/50 transition-colors" />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;

