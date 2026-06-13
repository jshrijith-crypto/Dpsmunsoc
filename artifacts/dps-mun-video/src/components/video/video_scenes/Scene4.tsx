import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 1800),
      setTimeout(() => setPhase(4), 4000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const keywords = ['UNSC', 'AIPPM', 'UNHRC', 'RBI', 'DRDO', 'SUPREME COURT'];

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center bg-[#C9A84C]"
      initial={{ clipPath: 'circle(0% at 50% 50%)' }}
      animate={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ clipPath: 'circle(0% at 50% 50%)' }}
      transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDAwIiAvPgo8L3N2Zz4=')] mix-blend-overlay" />

      <div className="text-center relative z-10">
        <motion.h2
          className="text-[8vw] font-black font-sans uppercase tracking-tighter text-[#0a0a0a] leading-none mb-6 mix-blend-multiply"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: phase >= 1 ? 1 : 1.2, opacity: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          Take The Floor
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-[60vw] mx-auto">
          {keywords.map((word, i) => (
            <motion.span
              key={word}
              className="px-6 py-2 border-2 border-[#0a0a0a] text-[#0a0a0a] font-sans font-bold text-[1.2vw] uppercase tracking-wider rounded-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 20 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
