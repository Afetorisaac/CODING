import React from 'react';
import type { Task } from '../../types';
import TaskCard from '../TaskCard';
import { motion } from 'framer-motion';

interface TaskListViewProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onStartPomodoro: (name: string) => void;
  onEdit: (task: Task) => void;
  isTaskActive: (time: string) => boolean;
}

const TaskListView: React.FC<TaskListViewProps> = ({ tasks, onToggle, onStartPomodoro, onEdit, isTaskActive }) => {
  return (
    <div className="grid grid-cols-1 gap-6">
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

export default TaskListView;
