import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import logo from '@assets/logo_(3)_1781348283059.png';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 4000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ y: 50 }}
        animate={{ y: phase >= 2 ? -20 : 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
          animate={{
            opacity: phase >= 1 ? 1 : 0,
            scale: phase >= 1 ? 1 : 0.5,
            rotateY: phase >= 1 ? 0 : 90,
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="mb-8"
        >
          <img src={logo} alt="DPS MUN Society" className="w-64 h-64 object-contain drop-shadow-2xl" />
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            className="text-[4vw] font-serif font-medium tracking-widest text-[#C9A84C] uppercase text-center"
            initial={{ y: '100%' }}
            animate={{ y: phase >= 2 ? '0%' : '100%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            DPS MUN Society
          </motion.h1>
        </div>

        <div className="overflow-hidden mt-4">
          <motion.p
            className="text-[1.2vw] font-sans tracking-[0.3em] text-white/70 uppercase"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: phase >= 3 ? '0%' : '100%', opacity: phase >= 3 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Diplomacy • Debate • Policy
          </motion.p>
        </div>
      </motion.div>

      {phase >= 1 && (
        <motion.div
          className="absolute inset-10 border border-[#C9A84C]/20 pointer-events-none"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      )}
    </motion.div>
  );
}
