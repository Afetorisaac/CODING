import React from 'react';
import type { Task } from '../../types';
import TaskCard from '../TaskCard';
import { motion } from 'framer-motion';

interface TaskGridViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onStartPomodoro: (name: string) => void;
  onEdit: (task: Task) => void;
  isTaskActive: (time: string) => boolean;
}

const TaskGridView: React.FC<TaskGridViewProps> = ({ tasks, onToggle, onStartPomodoro, onEdit, isTaskActive }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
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
  );
};

export default TaskGridView;
