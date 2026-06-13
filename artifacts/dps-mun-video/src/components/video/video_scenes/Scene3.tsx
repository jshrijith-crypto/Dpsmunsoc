import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import intramunLogo from '@assets/Proposal_doc_-_IntraMUN_1781350603417.png';
import synthesisLogo from '@assets/Proposal_doc_-_synthesis_1781350603418.png';
import policyxLogo from '@assets/Proposal_doc_-_PolicyX_1781350603417.png';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 2000),
      setTimeout(() => setPhase(4), 3000),
      setTimeout(() => setPhase(5), 7000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const events = [
    { title: 'IntraMUN 2026', desc: 'Flagship MUN Conference', date: 'June 15–17', logo: intramunLogo, p: 2 },
    { title: 'Synthesis 2026', desc: 'Advanced Debate Tournament', date: 'Aug 20–22', logo: synthesisLogo, p: 3 },
    { title: 'Policy X', desc: 'Policy-Making Simulation', date: 'Oct 10–12', logo: policyxLogo, p: 4 },
  ];

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center pt-[15vh]"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="text-center mb-[10vh]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 20 }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-[1.2vw] font-sans tracking-[0.4em] text-[#C9A84C] uppercase mb-4">The Umbrella Conference</h3>
        <h2 className="text-[5vw] font-serif leading-none text-white">THE FORUM</h2>
      </motion.div>

      <div className="flex gap-[5vw] w-full justify-center px-[10vw]">
        {events.map((evt, idx) => (
          <motion.div
            key={idx}
            className="flex flex-col items-center flex-1"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: phase >= evt.p ? 1 : 0, y: phase >= evt.p ? 0 : 40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-[15vw] h-[15vw] rounded-full border border-[#C9A84C]/20 bg-[#0a0a0a]/50 backdrop-blur-sm flex items-center justify-center p-8 mb-6 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-[#C9A84C]/10 mix-blend-overlay"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <img src={evt.logo} alt={evt.title} className="w-full h-full object-contain drop-shadow-lg relative z-10" />
            </div>
            <h4 className="text-[1.8vw] font-serif text-white mb-2">{evt.title}</h4>
            <p className="text-[1vw] text-[#C9A84C] font-sans tracking-wide uppercase mb-2">{evt.desc}</p>
            <p className="text-[0.9vw] text-white/50 font-sans tracking-widest">{evt.date}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
