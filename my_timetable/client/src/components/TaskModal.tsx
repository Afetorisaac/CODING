import React, { useState } from 'react';
import { X, Trash2, Clock } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Task } from '../types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
  defaultDay?: string;
}

const to24h = (time12h: string) => {
  if (!time12h) return '08:00';
  const [time, modifier] = time12h.split(' ');
  let [hours, minutes] = time.split(':');
  let h = parseInt(hours, 10);
  if (modifier === 'PM' && h < 12) h += 12;
  if (modifier === 'AM' && h === 12) h = 0;
  return `${h.toString().padStart(2, '0')}:${minutes}`;
};

const to12h = (time24h: string) => {
  let [hours, minutes] = time24h.split(':');
  let h = parseInt(hours, 10);
  const modifier = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h.toString().padStart(2, '0')}:${minutes} ${modifier}`;
};

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, task, defaultDay }) => {
  const addTask = useStore(state => state.addTask);
  const updateTask = useStore(state => state.updateTask);
  const deleteTask = useStore(state => state.deleteTask);
  
  const [formData, setFormData] = useState({
    title: task?.title || '',
    time: to24h(task?.time || '08:00 AM'),
    day: task?.day || defaultDay || 'Monday',
    type: task?.type || 'lecture',
    category: task?.category || 'Hacking',
    energy: task?.energy || 'Mid',
    priority: (task?.priority as any) || 'Q4'
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const submitData = { ...formData, time: to12h(formData.time) };
    if (task) {
      await updateTask(task.id, submitData);
    } else {
      await addTask(submitData);
    }
    onClose();
  };

  const handleDelete = async () => {
    if (task && confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="glass rounded-[2rem] p-8 max-w-md w-full border-amber-500/20 animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-gold uppercase tracking-tighter">
            {task ? 'Edit Protocol' : 'Add New Protocol'}
          </h3>
          <button onClick={onClose} className="text-white/40 hover:text-white"><X /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Objective</label>
            <input 
              type="text" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Time</label>
              <div className="relative">
                <Clock className="absolute left-3 top-3.5 w-5 h-5 text-white/30" />
                <input 
                  type="time" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:border-amber-500/50 outline-none"
                  value={formData.time}
                  onChange={e => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Day</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
                value={formData.day}
                onChange={e => setFormData({ ...formData, day: e.target.value })}
              >
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Type</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="lecture">Lecture</option>
                <option value="spiritual">Spiritual</option>
                <option value="review">Review</option>
                <option value="skill">Skill</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2 block">Category</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Hacking">Hacking</option>
                <option value="Finance">Finance</option>
                <option value="Design">Design</option>
                <option value="Spiritual">Spiritual</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 mt-4">
            {task && (
              <button 
                type="button"
                onClick={handleDelete}
                className="px-4 bg-red-900/20 text-red-400 rounded-xl hover:bg-red-900/40 transition"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button 
              type="submit"
              className="flex-grow bg-gold-gradient py-4 rounded-xl text-[#020617] font-black uppercase tracking-widest text-xs shadow-xl shadow-amber-900/20 active:scale-95 transition-all"
            >
              {task ? 'Update Protocol' : 'Deploy Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
