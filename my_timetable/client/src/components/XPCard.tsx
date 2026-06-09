import React from 'react';
import { motion } from 'framer-motion';

interface XPCardProps {
  label: string;
  xp: number;
}

const XPCard: React.FC<XPCardProps> = ({ label, xp }) => {
  const level = Math.floor(Math.sqrt(xp / 10)) + 1;
  const nextXP = Math.pow(level, 2) * 10;
  const prevXP = Math.pow(level - 1, 2) * 10;
  const progress = ((xp - prevXP) / (nextXP - prevXP)) * 100;

  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass p-5 rounded-[2rem] border-white/5 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-primary/5 blur-3xl -mr-8 -mt-8 group-hover:bg-gold-primary/10 transition-colors" />
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500/60 mb-1">{label} Domain</p>
          <h3 className="text-2xl font-black text-white tracking-tighter">Lvl {level}</h3>
        </div>
        <div className="text-right">
            <span className="text-[10px] font-bold text-white/30 block mb-1">STRENGTH</span>
            <span className="text-xs font-black text-amber-400">{xp} XP</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[8px] font-bold uppercase tracking-widest text-white/20">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[2px] border border-white/5">
            <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gold-gradient rounded-full shadow-[0_0_10px_rgba(251,191,36,0.3)]"
            />
        </div>
      </div>
    </motion.div>
  );
};

export default XPCard;

