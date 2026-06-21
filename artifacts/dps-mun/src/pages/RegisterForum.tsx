import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoIntraMUN from "@assets/Proposal_doc_-_IntraMUN_1781350603417.png";
import logoPolicyX from "@assets/Proposal_doc_-_PolicyX_1781350603417.png";
import logoSynthesis from "@assets/Proposal_doc_-_synthesis_1781350603418.png";

const events = [
  {
    id: "intramun",
    title: "IntraMUN 2026",
    description:
      "Committee-based Model United Nations conference featuring multiple committees and portfolio allocations.",
    path: "/register/forum/intramun",
    logo: logoIntraMUN,
  },
  {
    id: "synthesis",
    title: "Synthesis 2026",
    description:
      "High-intensity debate and ethics competition pushing the boundaries of rhetorical skill and unconventional thinking.",
    path: "/register/forum/synthesis",
    logo: logoSynthesis,
  },
  {
    id: "policyx",
    title: "Policy X 2026",
    description:
      "Rigorous simulation of domestic policy formulation across institutions such as the RBI, DRDO, NHRC, and Supreme Court.",
    path: "/register/forum/policyx",
    logo: logoPolicyX,
  },
];

export default function RegisterForum() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <button
            onClick={() => navigate("/register")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Registration Hub
          </button>

          <div className="text-xs font-medium tracking-widest text-primary uppercase mb-4">
            The Forum 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
            Select Your Event
          </h1>
          <p className="text-xl text-muted-foreground font-light">
            Select the event you wish to register for.
          </p>
        </motion.div>

        <div className="max-w-4xl grid md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="group relative rounded-3xl p-7 cursor-pointer overflow-hidden flex flex-col"
              style={{
                background: "rgba(0,0,0,0.14)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(212,175,55,0.18)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.18), 0 0 10px rgba(212,175,55,0.03)",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              }}
              whileHover={{ scale: 1.025 }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(212,175,55,0.38)";
                el.style.boxShadow = "0 6px 28px rgba(0,0,0,0.28), 0 0 18px rgba(212,175,55,0.09)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(212,175,55,0.18)";
                el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.18), 0 0 10px rgba(212,175,55,0.03)";
              }}
              onClick={() => navigate(event.path)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Logo */}
              <div className="flex items-center justify-center h-24 mb-6 select-none">
                {event.logo ? (
                  <img
                    src={event.logo}
                    alt={event.title}
                    draggable={false}
                    className="h-full w-auto max-w-full object-contain transition-opacity duration-300 group-hover:opacity-90"
                    loading="lazy"
                  />
                ) : (
                  <div className="text-2xl font-serif font-bold text-primary/40">{event.title}</div>
                )}
              </div>

              {/* Status badge */}
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium tracking-widest uppercase mb-4 self-start"
                style={{ background: "rgba(212,175,55,0.10)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.18)" }}
              >
                Registrations Open
              </div>

              <h2 className="text-xl font-serif font-bold mb-3 leading-tight">{event.title}</h2>
              <p className="text-muted-foreground font-light text-sm leading-relaxed flex-1 mb-8">
                {event.description}
              </p>

              <Button
                className="w-full uppercase tracking-widest text-xs font-medium gap-2 h-10"
                onClick={(e) => { e.stopPropagation(); navigate(event.path); }}
              >
                Register
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
