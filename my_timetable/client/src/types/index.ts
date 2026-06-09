export type Task = {
  id: string;
  userId: string;
  day: string;
  time: string;
  title: string;
  type: string;
  category: string;
  energy: string;
  completed: boolean;
  priority: 'Q1' | 'Q2' | 'Q3' | 'Q4';
}

export type User = {
  id: string;
  username: string;
  hackingXP: number;
  financeXP: number;
  designXP: number;
  spiritualXP: number;
  settings?: Settings;
}

export type Settings = {
  id: string;
  userId: string;
  focusTime: number;
  breakTime: number;
  ambientSound: string;
  fontSize: number;
  theme: string;
}

export type Win = {
  id: string;
  userId: string;
  text: string;
  date: string;
}

export type Habit = {
  id: string;
  userId: string;
  title: string;
  frequency: string;
  streak: number;
  lastDone?: string;
  priority: 'Q1' | 'Q2' | 'Q3' | 'Q4';
}
