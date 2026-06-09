import { create } from 'zustand';

interface PomodoroState {
  timeLeft: number;
  isRunning: boolean;
  isBreak: boolean;
  currentTask: string | null;
  focusTime: number;
  breakTime: number;
  start: (taskName?: string) => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setTimes: (focus: number, breakTime: number) => void;
}

const playSound = (type: 'start' | 'stop') => {
  const audio = new Audio(type === 'start' 
    ? 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3' 
    : 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
  audio.volume = 0.5;
  audio.play().catch(e => console.log('Audio playback prevented', e));
};

export const usePomodoro = create<PomodoroState>((set, get) => ({
  timeLeft: 25 * 60,
  isRunning: false,
  isBreak: false,
  currentTask: null,
  focusTime: 25,
  breakTime: 5,

  start: (taskName) => {
    if (taskName) set({ currentTask: taskName });
    set({ isRunning: true });
    playSound('start');
  },

  pause: () => {
    set({ isRunning: false });
    playSound('stop');
  },

  reset: () => {
    set(state => ({
        timeLeft: state.isBreak ? state.breakTime * 60 : state.focusTime * 60,
        isRunning: false
    }));
    playSound('stop');
  },

  tick: () => {
    const { timeLeft, isBreak, focusTime, breakTime } = get();
    if (timeLeft <= 0) {
      playSound('stop');
      if (!isBreak) {
        set({
          isBreak: true,
          timeLeft: breakTime * 60,
          isRunning: false
        });
      } else {
        set({
          isBreak: false,
          timeLeft: focusTime * 60,
          isRunning: false
        });
      }
      return;
    }
    set({ timeLeft: timeLeft - 1 });
  },

  setTimes: (focus, breakT) => set({
    focusTime: focus,
    breakTime: breakT,
    timeLeft: focus * 60
  })
}));
