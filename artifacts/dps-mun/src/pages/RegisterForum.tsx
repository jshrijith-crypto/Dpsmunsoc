import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";
import logoIntraMUN from "@assets/Proposal_doc_-_IntraMUN_1781350603417.png";
import logoPolicyX from "@assets/Proposal_doc_-_PolicyX_1781350603417.png";
import logoSynthesis from "@assets/Proposal_doc_-_synthesis_1781350603418.png";

const events = [
  {
    id: "intramun",
    title: "IntraMUN 2026",
    subtitle: "Flagship MUN Conference",
    description:
      "IntraMUN 2026 recreates the Model United Nations experience through immersive simulations of international and domestic governance — exploring issues such as global poverty, nuclear policy, gender-based violence, and constitutional law.",
    highlights: [
      { label: "Committees", items: ["UNSC", "AIPPM", "UNHRC", "Crisis Committee", "UNGA-DISEC", "ECOSOC", "+2 more"] },
      { label: "Key Issues", items: ["Global poverty", "Nuclear policy", "Gender-based violence"] },
    ],
    path: "/register/forum/intramun",
    logo: logoIntraMUN,
  },
  {
    id: "synthesis",
    title: "Synthesis 2026",
    subtitle: "Advanced Debate Tournament",
    description:
      "Synthesis is a high-intensity debate event designed to push participants beyond conventional debating. Defend morally difficult positions, adapt to unexpected interruptions, engage in turncoat rounds, and participate in advanced ethical and geopolitical debates.",
    highlights: [
      { label: "Events", items: ["Devil's Advocate: The Heretic's Defence", "Ethical Gauntlet"] },
      { label: "Format", items: ["Turncoat rounds", "Mid-round interruptions", "Policy debate"] },
    ],
    path: "/register/forum/synthesis",
    logo: logoSynthesis,
  },
  {
    id: "policyx",
    title: "Policy X 2026",
    subtitle: "Policy-Making Simulation",
    description:
      "An immersive policymaking simulation involving institutions such as the RBI, DRDO, NHRC, and Supreme Court. Create policy responses, negotiate agreements, manage crises, and build final resolutions under extreme simulated pressure.",
    highlights: [
      { label: "Institutions", items: ["RBI", "DRDO", "NHRC", "Supreme Court"] },
      { label: "Rounds", items: ["Blackout Crisis Simulation", "Pitch & Defence", "Deadlock Negotiation", "+4 more"] },
    ],
    path: "/register/forum/policyx",
    logo: logoPolicyX,
  },
];

export default function RegisterForum() {
  const [, navigate] = useLocation();

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-32">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8">

        {/* Header */}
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
            Three distinct events, each designed to challenge a different discipline.
          </p>
        </motion.div>

        {/* Cards — full width, 3-col desktop / 2-col tablet / 1-col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-3xl overflow-hidden flex flex-col cursor-pointer"
              style={{
                background: "rgba(0,0,0,0.14)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(212,175,55,0.18)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.18), 0 0 10px rgba(212,175,55,0.03)",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(212,175,55,0.40)";
                el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.30), 0 0 22px rgba(212,175,55,0.10)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(212,175,55,0.18)";
                el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.18), 0 0 10px rgba(212,175,55,0.03)";
                el.style.transform = "translateY(0px)";
              }}
              onClick={() => navigate(event.path)}
            >
              {/* Gold left accent on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary/0 group-hover:bg-primary transition-colors duration-300 z-20 rounded-l-3xl" />

              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 p-8 flex flex-col h-full">

                {/* Logo */}
                <div className="flex items-center justify-center h-28 mb-7 select-none">
                  {event.logo ? (
                    <img
                      src={event.logo}
                      alt={event.title}
                      draggable={false}
                      className="h-full w-auto max-w-[80%] object-contain group-hover:opacity-90 transition-opacity duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-2xl font-serif font-bold text-primary/40">{event.title}</span>
                  )}
                </div>

                {/* Status badge */}
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium tracking-widest uppercase mb-5 self-start"
                  style={{ background: "rgba(212,175,55,0.10)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.20)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                  Registrations Open
                </div>

                {/* Title + subtitle */}
                <div className="mb-4">
                  <h2 className="text-2xl font-serif font-bold leading-tight mb-1">{event.title}</h2>
                  <p className="text-xs uppercase tracking-widest text-primary/70 font-medium">{event.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-muted-foreground font-light text-sm leading-relaxed mb-7">
                  {event.description}
                </p>

                {/* Highlights */}
                <div className="space-y-4 mb-8 flex-1">
                  {event.highlights.map((section) => (
                    <div key={section.label}>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">
                        {section.label}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {section.items.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md text-xs font-light"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  className="w-full uppercase tracking-widest text-xs font-medium gap-2 h-11 mt-auto"
                  onClick={(e) => { e.stopPropagation(); navigate(event.path); }}
                >
                  Register Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
