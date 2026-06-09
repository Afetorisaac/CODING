import React from 'react';
import type { Task } from '../../types';
import TaskCard from '../TaskCard';
import { motion } from 'framer-motion';

interface TaskTimelineViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onStartPomodoro: (name: string) => void;
  onEdit: (task: Task) => void;
  isTaskActive: (time: string) => boolean;
}

const TaskTimelineView: React.FC<TaskTimelineViewProps> = ({ tasks, onToggle, onStartPomodoro, onEdit, isTaskActive }) => {
  return (
    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
      {tasks.map((task, idx) => (
        <div key={task.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            {/* Dot */}
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white/10 glass shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors ${isTaskActive(task.time) ? 'bg-amber-400 border-amber-500' : ''}`}>
                <div className={`w-2 h-2 rounded-full ${isTaskActive(task.time) ? 'bg-[#020617] animate-pulse' : 'bg-white/20'}`} />
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)]">
                <TaskCard 
                    task={task} 
                    onToggle={onToggle}
                    onStartPomodoro={onStartPomodoro}
                    onEdit={onEdit}
                    isActive={isTaskActive(task.time)}
                />
            </div>
        </div>
      ))}
    </div>
  );
};

export default TaskTimelineView;
