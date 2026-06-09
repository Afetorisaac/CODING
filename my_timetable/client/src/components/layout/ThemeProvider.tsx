import React, { useEffect } from 'react';
import { useStore } from '../../store/useStore';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = useStore(state => state.user);
  const settings = user?.settings;
  const theme = settings?.theme || 'default';
  const fontSize = settings?.fontSize || 16;

  const themes: Record<string, string> = {
    default: 'from-slate-950 via-purple-950 to-[#020617]',
    deepPurple: 'from-slate-950 via-indigo-950 to-[#020617]',
    solarGold: 'from-slate-950 via-amber-950 to-[#020617]',
    midnightTech: 'from-slate-950 via-slate-900 to-[#020617]',
  };

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  return (
    <div 
      className={`min-h-screen transition-all duration-700 bg-gradient-to-br ${themes[theme] || themes.default} selection:bg-amber-500/30 selection:text-white`}
    >
      {children}
    </div>
  );
};

