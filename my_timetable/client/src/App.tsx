import { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import Dashboard from './pages/Dashboard';
import { usePomodoro } from './store/usePomodoro';
import { ThemeProvider } from './components/layout/ThemeProvider';
import { Routes, Route } from 'react-router-dom';
import AddTaskPage from './pages/tasks/AddTaskPage';
import EditTaskPage from './pages/tasks/EditTaskPage';
import EisenhowerMatrix from './pages/EisenhowerMatrix';
import TaskStatusPage from './pages/TaskStatusPage';
import { ToastProvider } from './components/layout/ToastContext';

function App() {
  const [error, setError] = useState<string | null>(null);
  const fetchUser = useStore(state => state.fetchUser);
  const fetchTasks = useStore(state => state.fetchTasks);
  const fetchWins = useStore(state => state.fetchWins);
  const fetchHabits = useStore(state => state.fetchHabits);
  const tick = usePomodoro(state => state.tick);
  const isRunning = usePomodoro(state => state.isRunning);

  useEffect(() => {
    const init = async () => {
      try {
        await Promise.all([
          fetchUser(),
          fetchTasks(),
          fetchWins(),
          fetchHabits()
        ]);
      } catch (err: any) {
        console.error('App: Initialization failed', err);
        setError(err.message || 'Failed to initialize app');
      }
    };
    init();
  }, [fetchUser, fetchTasks, fetchWins, fetchHabits]);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        tick();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, tick]);

  if (error) {
    return (
      <div className="bg-slate-900 min-h-screen flex items-center justify-center p-8 text-center">
        <div className="glass p-8 rounded-2xl border-red-500/50 max-w-md">
          <h1 className="text-2xl font-bold text-red-500 mb-4">CRITICAL SYSTEM ERROR</h1>
          <p className="text-white/60 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <ToastProvider>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks/add" element={<AddTaskPage />} />
          <Route path="/tasks/edit/:id" element={<EditTaskPage />} />
          <Route path="/eisenhower" element={<EisenhowerMatrix />} />
          <Route path="/tasks/completed" element={<TaskStatusPage status="completed" />} />
          <Route path="/tasks/pending" element={<TaskStatusPage status="pending" />} />
        </Routes>
      </ThemeProvider>
    </ToastProvider>
  );
}

export default App;
