import React, { useState, useEffect } from 'react';
import { quotes } from '../../data/quotes';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

export const QuoteDisplay: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [type, setType] = useState<'financial' | 'spiritual' | 'hacking'>('financial');

  const rotateQuote = () => {
    const types: ('financial' | 'spiritual' | 'hacking')[] = ['financial', 'spiritual', 'hacking'];
    const nextType = types[Math.floor(Math.random() * types.length)];
    const typeQuotes = quotes[nextType];
    const nextIndex = Math.floor(Math.random() * typeQuotes.length);
    
    setType(nextType);
    setQuoteIndex(nextIndex);
  };

  useEffect(() => {
    rotateQuote();
    const interval = setInterval(rotateQuote, 30000); // Auto rotate every 30s
    return () => clearInterval(interval);
  }, []);

  const currentQuote = quotes[type][quoteIndex];

  const typeLabels = {
    financial: 'Wealth Protocol',
    spiritual: 'Spiritual Alignment',
    hacking: 'System Breach Mindset'
  };

  const typeColors = {
    financial: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
    spiritual: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
    hacking: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-[2.5rem] border-white/5 relative overflow-hidden group cursor-pointer hover:bg-white/[0.02] transition-all shadow-xl" 
      onClick={rotateQuote}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="flex items-center gap-4 mb-6">
        <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-[0.3em] ${typeColors[type]}`}>
          {typeLabels[type]}
        </div>
        <div className="h-[1px] flex-grow bg-white/5" />
        <Quote className="w-5 h-5 text-white/10 group-hover:text-amber-400/20 transition-colors" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${type}-${quoteIndex}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "circOut" }}
        >
          <p className="text-white/90 text-2xl font-medium leading-tight tracking-tight mb-6 italic">
            "{currentQuote.text}"
          </p>
          <div className="flex items-center gap-3 justify-end">
            <div className="w-8 h-[1px] bg-white/10" />
            <p className="text-sm font-black text-amber-400 uppercase tracking-widest">{currentQuote.author}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 blur-3xl rounded-full pointer-events-none group-hover:bg-amber-400/5 transition-all" />
    </motion.div>
  );
};

