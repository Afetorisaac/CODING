import React from 'react';
import { useStore } from '../store/useStore';
import { ArrowLeft, Download } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface WeeklyOverviewProps {
  onBack: () => void;
}

const WeeklyOverview: React.FC<WeeklyOverviewProps> = ({ onBack }) => {
  const { tasks, wins } = useStore();
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const dayPercentages = days.map(day => {
    const dayTasks = tasks.filter(t => t.day === day);
    if (dayTasks.length === 0) return 0;
    const completed = dayTasks.filter(t => t.completed).length;
    return Math.round((completed / dayTasks.length) * 100);
  });

  const chartData = {
    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    datasets: [{
      label: 'Productivity %',
      data: dayPercentages,
      borderColor: '#fbbf24',
      backgroundColor: 'rgba(251, 191, 36, 0.1)',
      borderWidth: 3,
      pointBackgroundColor: '#fbbf24',
      pointBorderColor: '#020617',
      pointRadius: 4,
      fill: true,
      tension: 0.4
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { display: false, min: 0, max: 100 },
      x: { 
        grid: { display: false },
        ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 9, weight: 'bold' } }
      }
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="max-w-[1600px] mx-auto p-6 md:p-12 animate-fade-in">
      <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 mb-12 md:mb-20">
        <div className="w-full xl:w-auto">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-3 text-amber-500/40 hover:text-amber-400 transition uppercase text-[10px] font-black tracking-[0.3em] mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Return to Mission Control
          </button>
          <h1 className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-white to-amber-500 uppercase tracking-tighter leading-none mb-4">
            STRATEGIC OVERVIEW
          </h1>
          <p className="text-amber-200/30 font-bold tracking-[0.4em] uppercase text-[10px]">
            Performance & Cognitive Synthesis
          </p>
        </div>

        <div className="glass p-6 md:p-10 rounded-[2.5rem] border-amber-500/20 w-full xl:w-auto min-w-[400px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient opacity-30" />
          <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em] text-amber-400 mb-6">
            <span>Performance Matrix</span>
            <span className="text-white">{totalProgress}%</span>
          </div>
          
          <div className="h-32 md:h-48 mb-8">
            <Line data={chartData} options={chartOptions as any} />
          </div>

          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[2px]">
            <div 
              className="h-full bg-gold-gradient rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(251,191,36,0.3)]" 
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-20">
        {days.map((day, dIdx) => {
          const dayTasks = tasks.filter(t => t.day === day);
          return (
            <div key={day} className="glass p-6 rounded-3xl border-amber-500/10 flex flex-col h-full hover:border-amber-500/30 transition-colors">
              <h3 className="text-amber-400 text-[10px] font-black uppercase tracking-widest mb-6 border-b border-amber-500/10 pb-4">{day}</h3>
              <div className="flex-grow space-y-2">
                {dayTasks.map(task => (
                  <div key={task.id} className={`flex items-center gap-2 ${task.completed ? 'opacity-30' : ''}`}>
                    <div className={`w-1 h-3 rounded-full ${task.completed ? 'bg-amber-500 shadow-[0_0_8px_rgba(251,191,36,0.5)]' : 'bg-white/10'}`} />
                    <span className="text-[9px] font-bold text-white/40 tabular-nums truncate w-12">{task.time}</span>
                    <span className={`text-[9px] font-medium truncate flex-1 ${task.completed ? 'line-through' : ''}`}>{task.title}</span>
                  </div>
                ))}
                {dayTasks.length === 0 && <span className="text-[9px] text-white/5 italic">No ops</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyOverview;
