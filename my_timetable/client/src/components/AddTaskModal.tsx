import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../store/useStore';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDay: string;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, defaultDay }) => {
  const addTask = useStore(state => state.addTask);
  const [formData, setFormData] = useState({
    title: '',
    time: '08:00 AM',
    day: defaultDay,
    type: 'lecture',
    category: 'Hacking',
    energy: 'Mid',
    priority: 'Q4' as const
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addTask(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="glass rounded-[2rem] p-8 max-w-md w-full border-amber-500/20 animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-gold uppercase tracking-tighter">Add New Protocol</h3>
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
              <input 
                type="text" 
                placeholder="08:00 AM"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
                value={formData.time}
                onChange={e => setFormData({ ...formData, time: e.target.value })}
              />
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

          <button 
            type="submit"
            className="w-full bg-gold-gradient py-4 rounded-xl text-[#020617] font-black uppercase tracking-widest text-xs mt-4 shadow-xl shadow-amber-900/20 active:scale-95 transition-all"
          >
            Deploy Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
