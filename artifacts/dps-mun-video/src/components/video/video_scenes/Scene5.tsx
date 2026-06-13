import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import logo from '@assets/logo_(3)_1781348283059.png';

export function Scene5() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 5000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.5 }}
    >
      <motion.div
        className="w-[1px] h-[20vh] bg-gradient-to-b from-transparent via-[#C9A84C] to-transparent mb-10"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 30 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <img src={logo} alt="DPS MUN Society" className="w-48 h-48 object-contain mb-8 filter brightness-150" />

        <h2 className="text-[3.5vw] font-serif text-white mb-4 text-center leading-tight">
          Shape Policy.<br />
          <span className="text-[#C9A84C] italic">Shape Tomorrow.</span>
        </h2>

        <p className="text-[1.2vw] font-sans tracking-[0.3em] text-white/50 uppercase mt-8">
          Join The Secretariat
        </p>
      </motion.div>
    </motion.div>
  );
}
