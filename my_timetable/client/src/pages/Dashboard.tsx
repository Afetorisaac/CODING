import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import XPCard from '../components/XPCard';
import PomodoroOverlay from '../components/PomodoroOverlay';
import { usePomodoro } from '../store/usePomodoro';
import { Menu, X, ArrowRight, Plus, MoreVertical, ChevronDown, Layout, CheckCircle2, Circle, FileText, Download, Settings, List, Grid, Columns, Clock as ClockIcon, Calendar } from 'lucide-react';
import type { Task } from '../types';
import { QuoteDisplay } from '../components/layout/QuoteDisplay';
import { SettingsSidebar } from '../components/settings/SettingsSidebar';
import { useNavigate } from 'react-router-dom';
import { HabitTracker } from '../components/HabitTracker';
import { generateTimetablePDF, generateCompletedTasksPDF } from '../utils/pdfGenerator';
import { useToast } from '../components/layout/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';

import TaskListView from '../components/views/TaskListView';
import TaskGridView from '../components/views/TaskGridView';
import TaskKanbanView from '../components/views/TaskKanbanView';
import TaskTimelineView from '../components/views/TaskTimelineView';
import TaskCalendarView from '../components/views/TaskCalendarView';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, tasks, wins, toggleTask, addWin } = useStore();
  const { showToast } = useToast();
  const startPomodoro = usePomodoro(state => state.start);
  const [selectedDay, setSelectedDay] = useState(new Date().toLocaleDateString('en-US', { weekday: 'long' }));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [winText, setWinText] = useState('');
  const [isDaysExpanded, setIsDaysExpanded] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'kanban' | 'timeline' | 'calendar'>('list');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dayTasks = tasks.filter(t => t.day === selectedDay).sort((a, b) => a.time.localeCompare(b.time));
  const completedCount = dayTasks.filter(t => t.completed).length;
  const progress = dayTasks.length > 0 ? (completedCount / dayTasks.length) * 100 : 0;

  const handleToggleTask = async (id: string) => {
    const task = tasks.find(t => t.id === id);
    await toggleTask(id);
    if (task) {
      if (!task.completed) {
        const amount = task.energy === 'High' ? 15 : (task.energy === 'Mid' ? 10 : 5);
        showToast(`+${amount} ${task.category} XP Awarded!`, 'success');
      } else {
        showToast('Task marked as pending', 'info');
      }
    }
  };

  const handleSaveWin = async () => {
    if (!winText.trim()) return;
    await addWin(winText);
    showToast('Strategic win archived protocol successful', 'success');
    setWinText('');
  };

  const timeToMinutes = (timeStr: string) => {
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':');
    let h = parseInt(hours);
    if (h === 12) h = 0;
    if (modifier === 'PM') h += 12;
    return h * 60 + parseInt(minutes);
  };

  const isTaskActive = (taskTime: string, nextTaskTime?: string) => {
    const now = currentTime.getHours() * 60 + currentTime.getMinutes();
    const start = timeToMinutes(taskTime);
    const end = nextTaskTime ? timeToMinutes(nextTaskTime) : 1440;
    return now >= start && now < end && selectedDay === new Date().toLocaleDateString('en-US', { weekday: 'long' });
  };

  const renderView = () => {
    const viewProps = {
      tasks: dayTasks,
      onToggle: handleToggleTask,
      onStartPomodoro: (name: string) => { startPomodoro(name); showToast(`Focus protocol engaged: ${name}`, 'info'); },
      onEdit: (task: Task) => navigate(`/tasks/edit/${task.id}`),
      isTaskActive: (time: string) => isTaskActive(time, dayTasks[dayTasks.findIndex(t => t.time === time) + 1]?.time)
    };

    switch (viewMode) {
      case 'grid': return <TaskGridView {...viewProps} />;
      case 'kanban': return <TaskKanbanView {...viewProps} />;
      case 'timeline': return <TaskTimelineView {...viewProps} />;
      case 'calendar': return <TaskCalendarView tasks={tasks} onToggle={handleToggleTask} onEdit={(task) => navigate(`/tasks/edit/${task.id}`)} />;
      default: return <TaskListView {...viewProps} />;
    }
  };

  return (
    <div className="relative min-h-screen pb-20 overflow-x-hidden bg-deep">
      <PomodoroOverlay />
      <SettingsSidebar isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

      {/* Sidebar - Enhanced 2026 Style */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-[#020617]/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-80 glass z-[70] p-8 border-r border-white/10 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <div>
                    <h2 className="text-3xl font-black tracking-tighter text-white">LAW-VIC</h2>
                    <div className="h-1.5 w-12 bg-gold-gradient rounded-full mt-1" />
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 glass rounded-xl text-white/40 hover:text-rose-400 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex-1 space-y-8 overflow-y-auto custom-scrollbar pr-2">
                  <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => { navigate('/eisenhower'); setIsSidebarOpen(false); }}
                      className="flex items-center justify-between w-full px-6 py-5 bg-gold-gradient rounded-2xl text-[#020617] font-black uppercase tracking-widest text-[10px] shadow-[0_0_30px_rgba(251,191,36,0.2)]"
                  >
                      Strategic Matrix
                      <ArrowRight className="w-4 h-4" strokeWidth={3} />
                  </motion.button>

                  <div className="space-y-2">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-4 px-2">Navigation</h3>
                      <button 
                          onClick={() => { navigate('/'); setIsSidebarOpen(false); }}
                          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition group"
                      >
                          <Layout className="w-5 h-5 group-hover:text-amber-400" />
                          <span className="font-bold tracking-tight">Main Hub</span>
                      </button>
                      <button 
                          onClick={() => { navigate('/tasks/completed'); setIsSidebarOpen(false); }}
                          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition group"
                      >
                          <CheckCircle2 className="w-5 h-5 group-hover:text-emerald-400" />
                          <span className="font-bold tracking-tight">Completed Tasks</span>
                      </button>
                      <button 
                          onClick={() => { navigate('/tasks/pending'); setIsSidebarOpen(false); }}
                          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition group"
                      >
                          <Circle className="w-5 h-5 group-hover:text-rose-400" />
                          <span className="font-bold tracking-tight">Pending Tasks</span>
                      </button>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-white/5">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-4 px-2">Intelligence Reports</h3>
                      <button 
                          onClick={() => { generateTimetablePDF(tasks); showToast('Generating intelligence report...', 'info'); setIsSidebarOpen(false); }}
                          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/60 hover:text-amber-400 hover:bg-white/5 transition group"
                      >
                          <FileText className="w-5 h-5" />
                          <span className="font-bold tracking-tight">Print Timetable</span>
                      </button>
                      <button 
                          onClick={() => { generateCompletedTasksPDF(tasks); showToast('Exporting win log protocol...', 'info'); setIsSidebarOpen(false); }}
                          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/60 hover:text-emerald-400 hover:bg-white/5 transition group"
                      >
                          <Download className="w-5 h-5" />
                          <span className="font-bold tracking-tight">Export Win Log</span>
                      </button>
                  </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-6 md:p-12 relative z-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSidebarOpen(true)} 
              className="p-4 glass rounded-2xl hover:bg-white/5 transition group border-white/5 shadow-xl"
            >
              <Menu className="w-8 h-8 group-hover:text-amber-400 transition" />
            </motion.button>
            <div>
              <h1 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-amber-400 to-amber-600 uppercase tracking-tighter drop-shadow-sm">LAW-VIC MISSION CONTROL</h1>
              <p className="text-amber-400/80 font-black uppercase tracking-[0.3em] text-[10px] mt-1">Hyper-Performance Schedule & Routine Optimization Matrix</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 self-end md:self-center relative">
            <div className="flex items-center glass px-6 py-3 rounded-2xl gap-4 border-white/5 shadow-xl">
              <button onClick={() => showToast('Ambient rain protocol active', 'info')} className="text-sm font-bold text-white/40 hover:text-amber-400 transition">🌧️</button>
              <button onClick={() => showToast('Focus frequency engaged', 'info')} className="text-sm font-bold text-white/40 hover:text-amber-400 transition">🎵</button>
              <div className="w-[1px] h-4 bg-white/10" />
              <button 
                onClick={() => { setIsAudioOn(!isAudioOn); showToast(`System audio ${!isAudioOn ? 'online' : 'silent'}`, 'info'); }}
                className={`text-[10px] font-black uppercase tracking-widest transition-all ${isAudioOn ? 'text-amber-400' : 'text-white/20'}`}
              >
                {isAudioOn ? 'Audio On' : 'Audio Off'}
              </button>
            </div>

            {/* More Menu Dropdown */}
            <div className="relative">
              <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                  className={`p-4 glass rounded-2xl transition group border-white/5 shadow-xl ${isMoreMenuOpen ? 'bg-amber-400/10 border-amber-500/30' : 'hover:bg-white/5'}`}
              >
                <MoreVertical className={`w-6 h-6 transition-colors ${isMoreMenuOpen ? 'text-amber-400' : 'group-hover:text-amber-400'}`} />
              </motion.button>

              <AnimatePresence>
                {isMoreMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsMoreMenuOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-4 w-64 glass rounded-3xl border-white/10 shadow-2xl p-4 z-50 overflow-hidden"
                    >
                      <div className="space-y-6">
                        <div>
                          <p className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20 mb-4 px-2">View Experience</p>
                          <div className="grid grid-cols-2 gap-2">
                            <button 
                              onClick={() => { setViewMode('list'); setIsMoreMenuOpen(false); }}
                              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'list' ? 'bg-amber-400 text-[#020617]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                            >
                              <List size={14} /> List
                            </button>
                            <button 
                              onClick={() => { setViewMode('grid'); setIsMoreMenuOpen(false); }}
                              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-amber-400 text-[#020617]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                            >
                              <Grid size={14} /> Grid
                            </button>
                            <button 
                              onClick={() => { setViewMode('kanban'); setIsMoreMenuOpen(false); }}
                              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'kanban' ? 'bg-amber-400 text-[#020617]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                            >
                              <Columns size={14} /> Kanban
                            </button>
                            <button 
                              onClick={() => { setViewMode('timeline'); setIsMoreMenuOpen(false); }}
                              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'timeline' ? 'bg-amber-400 text-[#020617]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                            >
                              <ClockIcon size={14} /> Timeline
                            </button>
                            <button 
                              onClick={() => { setViewMode('calendar'); setIsMoreMenuOpen(false); }}
                              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'calendar' ? 'bg-amber-400 text-[#020617]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                            >
                              <Calendar size={14} /> Calendar
                            </button>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-white/5 space-y-2">
                          <button 
                            onClick={() => { setIsSettingsOpen(true); setIsMoreMenuOpen(false); }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-white/60 hover:text-white hover:bg-white/5 transition-all"
                          >
                            <Settings size={14} /> System Settings
                          </button>
                          <button 
                            onClick={() => { generateTimetablePDF(tasks); setIsMoreMenuOpen(false); }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-white/60 hover:text-amber-400 hover:bg-white/5 transition-all"
                          >
                            <FileText size={14} /> Print Timetable
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="space-y-12">
          {/* Quote Section - Floating & Animated */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <QuoteDisplay />
          </motion.div>

          <div className="glass rounded-[3rem] p-8 md:p-12 min-h-[700px] border-white/5 shadow-2xl relative overflow-hidden bg-white/[0.01]">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-400/5 blur-[120px] rounded-full pointer-events-none" />

            {/* XP Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 relative z-10">
                <XPCard label="Hacking" xp={user?.hackingXP || 0} />
                <XPCard label="Finance" xp={user?.financeXP || 0} />
                <XPCard label="Design" xp={user?.designXP || 0} />
                <XPCard label="Spiritual" xp={user?.spiritualXP || 0} />
            </div>

            {/* Collapsible Days - Enhanced 2026 Style */}
            <div className="mb-12 relative z-10">
                <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setIsDaysExpanded(!isDaysExpanded)}
                    className={`flex items-center gap-6 px-10 py-6 glass rounded-3xl border-white/5 hover:bg-white/5 transition-all group shadow-xl ${isDaysExpanded ? 'bg-white/5 border-amber-500/20' : ''}`}
                >
                    <span className="text-4xl font-black text-white uppercase tracking-tighter drop-shadow-sm">{selectedDay}</span>
                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                      <ChevronDown className={`w-6 h-6 text-amber-400 transition-transform duration-500 ${isDaysExpanded ? 'rotate-180' : ''}`} />
                    </div>
                </motion.button>
                
                <AnimatePresence>
                  {isDaysExpanded && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0, y: -20 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="grid grid-cols-2 md:grid-cols-7 gap-3 mt-4 overflow-hidden"
                    >
                        {days.map(day => (
                            <motion.button 
                                key={day}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => { setSelectedDay(day); setIsDaysExpanded(false); }}
                                className={`px-4 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all border ${selectedDay === day ? 'bg-gold-gradient text-[#020617] border-transparent shadow-xl shadow-amber-900/40' : 'glass text-white/30 border-white/5 hover:text-white hover:bg-white/5'}`}
                            >
                                {day.slice(0, 3)}
                            </motion.button>
                        ))}
                    </motion.div>
                  )}
                </AnimatePresence>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-12 relative z-10">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-[10px] font-black uppercase tracking-widest text-amber-400 border-amber-500/20">
                            <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
                            System Active
                        </div>
                        <div className="px-4 py-2 glass rounded-full text-[10px] font-black uppercase tracking-widest text-white/40 border-white/10">
                            {currentTime.toLocaleTimeString([], { hour12: true, hour: '2-digit', minute: '2-digit' }).toUpperCase()}
                        </div>
                        <motion.button 
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => navigate('/tasks/add')}
                            className="w-10 h-10 glass rounded-2xl flex items-center justify-center text-amber-400 hover:bg-gold-gradient hover:text-[#020617] transition-all border-white/5 shadow-lg"
                        >
                            <Plus className="w-6 h-6" />
                        </motion.button>
                    </div>
                    <div className="h-1 w-24 bg-gold-gradient rounded-full opacity-50" />
                </div>

                <div className="w-full md:w-96">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-4 px-1">
                        <span>Operational Mastery</span>
                        <span className="text-amber-400">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-4 w-full bg-white/5 rounded-2xl overflow-hidden border border-white/5 p-1 relative shadow-inner">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1.5, ease: "circOut" }}
                            className="h-full bg-gradient-to-r from-indigo-500 via-amber-400 to-emerald-400 rounded-xl relative" 
                        >
                          <div className="absolute inset-0 bg-white/20 blur-sm mix-blend-overlay" />
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="min-h-[700px] relative z-10">
                {dayTasks.length > 0 || viewMode === 'calendar' ? (
                    renderView()
                ) : (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-40 glass rounded-[3rem] border-white/5 bg-white/[0.01]"
                    >
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/5 shadow-2xl">
                          <ClockIcon className="w-10 h-10 text-white/10" />
                        </div>
                        <p className="text-white/20 uppercase tracking-[0.6em] font-black text-xs">No Operational Directives Found</p>
                        <p className="text-white/5 text-[10px] mt-4 font-bold uppercase tracking-widest">Awaiting Command Input</p>
                    </motion.div>
                )}
            </div>

            {/* Mission Debrief Section - Re-styled */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-32 relative z-10">
                <div className="lg:col-span-2 glass rounded-[3rem] p-8 md:p-12 border-white/5 relative overflow-hidden group bg-white/[0.01] shadow-2xl">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/5 blur-[100px] -mr-40 -mt-40 transition-all group-hover:bg-amber-400/10 pointer-events-none" />
                    <h2 className="text-4xl font-black text-white mb-10 uppercase tracking-tighter flex items-center gap-6">
                        <span className="w-16 h-2 bg-gold-gradient rounded-full" />
                        Mission Debrief
                    </h2>
                    <div className="relative">
                        <textarea 
                            value={winText}
                            onChange={e => setWinText(e.target.value)}
                            className="w-full h-56 bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-10 text-white focus:outline-none focus:border-amber-500/40 focus:bg-white/[0.04] transition-all placeholder:text-white/5 text-xl font-medium leading-relaxed resize-none shadow-inner" 
                            placeholder="Document your strategic wins..." 
                        />
                        <motion.button 
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSaveWin}
                            className="mt-8 md:absolute md:mt-0 md:bottom-10 md:right-10 w-full md:w-auto px-12 py-6 bg-gold-gradient text-[#020617] rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-amber-900/40 hover:shadow-amber-900/60 transition-all"
                        >
                            Archive Protocol
                        </motion.button>
                    </div>
                </div>

                <div className="h-[520px]">
                    <HabitTracker />
                </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
