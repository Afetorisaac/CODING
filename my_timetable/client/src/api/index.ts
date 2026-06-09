import axios from 'axios';
import type { Task, User, Win, Habit } from '../types';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

export const taskApi = {
  getAll: () => api.get<Task[]>('/tasks').then(res => res.data),
  update: (id: string, updates: Partial<Omit<Task, 'id' | 'userId'>>) => api.patch<Task>(`/tasks/${id}`, updates).then(res => res.data),
  create: (task: Omit<Task, 'id' | 'userId' | 'completed'>) => api.post<Task>('/tasks', task).then(res => res.data),
  delete: (id: string) => api.delete(`/tasks/${id}`).then(res => res.data),
};

export const userApi = {
  getProfile: () => api.get<User>('/user').then(res => res.data),
  awardXP: (category: string, amount: number) => api.post<User>('/xp', { category, amount }).then(res => res.data),
};

export const winApi = {
  getAll: () => api.get<Win[]>('/wins').then(res => res.data),
  create: (text: string) => api.post<Win>('/wins', { text }).then(res => res.data),
};

export const habitApi = {
  getAll: () => api.get<Habit[]>('/habits').then(res => res.data),
  create: (title: string, frequency: string) => api.post<Habit>('/habits', { title, frequency }).then(res => res.data),
  markDone: (id: string) => api.post<Habit>(`/habits/${id}/done`).then(res => res.data),
};

export default api;
