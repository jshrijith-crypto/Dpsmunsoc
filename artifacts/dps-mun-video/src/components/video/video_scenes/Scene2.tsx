import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2200),
      setTimeout(() => setPhase(4), 5000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex items-center px-[10vw]"
      initial={{ opacity: 0, x: '10%' }}
      animate={{ opacity: 1, x: '0%' }}
      exit={{ opacity: 0, x: '-10%', filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-[60vw]">
        <motion.div
          className="h-[2px] bg-[#C9A84C] mb-8"
          initial={{ width: 0 }}
          animate={{ width: phase >= 1 ? '100px' : 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />

        <div className="overflow-hidden">
          <motion.h2
            className="text-[6vw] font-serif leading-none tracking-tight text-white mb-4"
            initial={{ y: '100%', rotateX: 20 }}
            animate={{ y: phase >= 2 ? '0%' : '100%', rotateX: phase >= 2 ? 0 : 20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            A Generation<br />
            <span className="text-[#C9A84C] italic">of Voices</span>
          </motion.h2>
        </div>

        <motion.p
          className="text-[1.5vw] font-sans text-white/60 max-w-[40vw] mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Not just debates. Not just resolutions.
          We are building the architects of tomorrow through rigorous intellectual discourse.
        </motion.p>
      </div>

      <motion.div
        className="absolute right-[10vw] top-[30vh] w-[20vw] h-[40vh] border border-[#C9A84C]/30 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
        animate={{ opacity: phase >= 1 ? 1 : 0, scale: 1, rotateY: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="w-[15vw] h-[30vh] border border-[#C9A84C]/50" />
      </motion.div>
    </motion.div>
  );
}
