import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Task } from '../../types';

interface TaskCalendarViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
}

const TaskCalendarView: React.FC<TaskCalendarViewProps> = ({ tasks, onToggle, onEdit }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const totalDays = daysInMonth(year, month);
  const startDay = firstDayOfMonth(year, month);
  const adjustedStartDay = startDay === 0 ? 6 : startDay - 1; // Adjust for Monday start

  const calendarDays = [];
  for (let i = 0; i < adjustedStartDay; i++) calendarDays.push(null);
  for (let i = 1; i <= totalDays; i++) calendarDays.push(i);

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="glass rounded-[3rem] p-8 md:p-12 border-white/5 bg-white/[0.01] shadow-2xl relative overflow-hidden">
      <div className="flex justify-between items-center mb-12">
        <div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
                <Target className="text-amber-400 w-8 h-8" />
                Operational Calendar
            </h2>
            <p className="text-white/20 font-black uppercase tracking-[0.3em] text-[10px] mt-2">Strategic Deployment Timeline</p>
        </div>
        <div className="flex items-center gap-6">
            <h3 className="text-xl font-black text-white uppercase tracking-widest">{monthName} {year}</h3>
            <div className="flex gap-2">
                <button onClick={prevMonth} className="p-3 glass rounded-xl text-white/40 hover:text-amber-400 transition border-white/10">
                    <ChevronLeft size={20} />
                </button>
                <button onClick={nextMonth} className="p-3 glass rounded-xl text-white/40 hover:text-amber-400 transition border-white/10">
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-4">
        {dayNames.map(d => (
            <div key={d} className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-white/20 mb-4">{d}</div>
        ))}
        {calendarDays.map((day, idx) => (
            <div 
                key={idx} 
                className={`min-h-[120px] rounded-3xl p-4 border transition-all ${day ? 'glass border-white/5 bg-white/[0.01] hover:bg-white/[0.03]' : 'opacity-0'}`}
            >
                {day && (
                    <>
                        <span className="text-xs font-black text-white/40">{day}</span>
                        <div className="mt-3 space-y-1.5">
                            {/* In this simplified version, we'll just show markers for tasks on that day of week */}
                            {/* Real implementation would need task dates, but tasks currently only have 'day' (Monday-Sunday) */}
                            {/* We'll show tasks if the current calendar day matches the task day */}
                            {tasks.filter(t => {
                                const date = new Date(year, month, day);
                                const taskDay = t.day;
                                return date.toLocaleDateString('en-US', { weekday: 'long' }) === taskDay;
                            }).slice(0, 3).map(t => (
                                <div 
                                    key={t.id} 
                                    onClick={() => onEdit(t)}
                                    className={`h-1.5 rounded-full ${t.completed ? 'bg-emerald-500/40' : 'bg-amber-400/40'} cursor-pointer hover:scale-110 transition-transform`}
                                    title={t.title}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        ))}
      </div>
    </div>
  );
};

export default TaskCalendarView;
