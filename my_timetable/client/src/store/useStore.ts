import { create } from 'zustand';
import type { Task, User, Win, Habit, Settings } from '../types';
import { taskApi, userApi, winApi, habitApi } from '../api';

interface AppState {
  user: User | null;
  tasks: Task[];
  wins: Win[];
  habits: Habit[];
  loading: boolean;
  fetchUser: () => Promise<void>;
  fetchTasks: () => Promise<void>;
  fetchWins: () => Promise<void>;
  fetchHabits: () => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'userId'>>) => Promise<void>;
  awardXP: (category: string, amount: number) => Promise<void>;
  addWin: (text: string) => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'userId' | 'completed'>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateSettings: (settings: Partial<Settings>) => Promise<void>;
  addHabit: (title: string, frequency: string) => Promise<void>;
  markHabitDone: (id: string) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  tasks: [],
  wins: [],
  habits: [],
  loading: false,

  fetchUser: async () => {
    const user = await userApi.getProfile();
    set({ user });
  },

  fetchTasks: async () => {
    const tasks = await taskApi.getAll();
    set({ tasks });
  },

  fetchWins: async () => {
    const wins = await winApi.getAll();
    set({ wins });
  },

  fetchHabits: async () => {
    const habits = await habitApi.getAll();
    set({ habits });
  },

  toggleTask: async (id: string) => {
    const task = get().tasks.find(t => t.id === id);
    if (!task) return;

    const updatedTask = await taskApi.update(id, { completed: !task.completed });
    set(state => ({
      tasks: state.tasks.map(t => t.id === id ? updatedTask : t)
    }));

    // Award XP if completed
    if (updatedTask.completed) {
      const amount = updatedTask.energy === 'High' ? 15 : (updatedTask.energy === 'Mid' ? 10 : 5);
      await get().awardXP(updatedTask.category, amount);
    } else {
      const amount = task.energy === 'High' ? -15 : (task.energy === 'Mid' ? -10 : -5);
      await get().awardXP(updatedTask.category, amount);
    }
  },

  updateTask: async (id: string, updates: Partial<Omit<Task, 'id' | 'userId'>>) => {
    const updatedTask = await taskApi.update(id, updates);
    set(state => ({
      tasks: state.tasks.map(t => t.id === id ? updatedTask : t)
    }));
  },

  awardXP: async (category: string, amount: number) => {
    const updatedUser = await userApi.awardXP(category, amount);
    set({ user: updatedUser });
  },

  addWin: async (text: string) => {
    const win = await winApi.create(text);
    set(state => ({ wins: [win, ...state.wins] }));
  },

  addTask: async (task: Omit<Task, 'id' | 'userId' | 'completed'>) => {
    const newTask = await taskApi.create(task);
    set(state => ({ tasks: [...state.tasks, newTask] }));
  },

  deleteTask: async (id: string) => {
    await taskApi.delete(id);
    set(state => ({ tasks: state.tasks.filter(t => t.id !== id) }));
  },

  updateSettings: async (settings) => {
    // In a real app, this would be an API call
    set(state => {
      if (!state.user) return state;
      return {
        user: {
          ...state.user,
          settings: state.user.settings ? { ...state.user.settings, ...settings } : undefined
        }
      };
    });
  },

  addHabit: async (title, frequency) => {
    const habit = await habitApi.create(title, frequency);
    set(state => ({ habits: [...state.habits, habit] }));
  },

  markHabitDone: async (id) => {
    const updatedHabit = await habitApi.markDone(id);
    set(state => ({
      habits: state.habits.map(h => h.id === id ? updatedHabit : h)
    }));
    await get().awardXP('Spiritual', 10);
  }
}));
