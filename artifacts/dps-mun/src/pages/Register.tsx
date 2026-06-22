import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";

export default function Register() {
  const [, navigate] = useLocation();

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-32">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="text-xs font-medium tracking-widest text-primary uppercase mb-4">
            DPS MUNSOC 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Registration Hub
          </h1>
          <p className="text-xl text-muted-foreground font-light">
            Select a conference to begin your registration.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="group relative rounded-3xl p-8 md:p-10 cursor-pointer overflow-hidden"
            style={{
              background: "rgba(0,0,0,0.18)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(212,175,55,0.22)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.22), 0 0 12px rgba(212,175,55,0.04)",
            }}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate("/register/forum")}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase mb-8"
              style={{ background: "rgba(212,175,55,0.12)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.22)" }}>
              Registrations Open
            </div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight">
              The Forum 2026
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-6">
              The Forum consists of three flagship events:
            </p>
            <ul className="space-y-2 mb-10">
              {["IntraMUN 2026", "Synthesis 2026", "Policy X 2026"].map((e) => (
                <li key={e} className="flex items-center gap-3 text-sm">
                  <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-foreground/80">{e}</span>
                </li>
              ))}
            </ul>

            <Button
              className="w-full h-12 uppercase tracking-widest text-sm font-medium gap-2"
              onClick={(e) => { e.stopPropagation(); navigate("/register/forum"); }}
            >
              Enter Registration
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative rounded-3xl p-8 md:p-10 overflow-hidden opacity-60"
            style={{
              background: "rgba(0,0,0,0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.16)",
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase mb-8"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.08)" }}>
              Opening Soon
            </div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight">
              Future MUN
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-10">
              Registrations will open soon. Stay tuned for updates on Future MUN.
            </p>

            <Button
              disabled
              variant="outline"
              className="w-full h-12 uppercase tracking-widest text-sm font-medium border-white/10 text-white/30 cursor-not-allowed"
            >
              Coming Soon
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
