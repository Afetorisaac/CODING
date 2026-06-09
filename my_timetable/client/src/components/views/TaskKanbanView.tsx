import React from 'react';
import type { Task } from '../../types';
import TaskCard from '../TaskCard';
import { motion } from 'framer-motion';

interface TaskKanbanViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onStartPomodoro: (name: string) => void;
  onEdit: (task: Task) => void;
  isTaskActive: (time: string) => boolean;
}

const TaskKanbanView: React.FC<TaskKanbanViewProps> = ({ tasks, onToggle, onStartPomodoro, onEdit, isTaskActive }) => {
  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Pending Column */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-4">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/40">Pending Protocol</h3>
            <span className="ml-auto glass px-2 py-0.5 rounded text-[10px] text-amber-400">{pendingTasks.length}</span>
        </div>
        <div className="space-y-4">
            {pendingTasks.map(task => (
                <TaskCard 
                    key={task.id} 
                    task={task} 
                    onToggle={onToggle}
                    onStartPomodoro={onStartPomodoro}
                    onEdit={onEdit}
                    isActive={isTaskActive(task.time)}
                />
            ))}
        </div>
      </div>

      {/* Completed Column */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-4">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/40">Archived Mission</h3>
            <span className="ml-auto glass px-2 py-0.5 rounded text-[10px] text-emerald-400">{completedTasks.length}</span>
        </div>
        <div className="space-y-4">
            {completedTasks.map(task => (
                <TaskCard 
                    key={task.id} 
                    task={task} 
                    onToggle={onToggle}
                    onStartPomodoro={onStartPomodoro}
                    onEdit={onEdit}
                    isActive={isTaskActive(task.time)}
                />
            ))}
        </div>
      </div>
    </div>
  );
};

export default TaskKanbanView;
