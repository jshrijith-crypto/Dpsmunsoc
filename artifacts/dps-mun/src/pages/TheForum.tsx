import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar, MapPin, ArrowRight, ChevronLeft } from "lucide-react";
import logoIntraMUN from "@assets/Proposal_doc_-_IntraMUN_1781350603417.png";
import logoPolicyX from "@assets/Proposal_doc_-_PolicyX_1781350603417.png";
import logoSynthesis from "@assets/Proposal_doc_-_synthesis_1781350603418.png";

type EventDetail = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  date: string;
  location: string;
  committees?: string[];
  topics?: string[];
  subEvents?: string[];
  institutions?: string[];
  rounds?: string[];
  fullDescription: string;
  highlights: { label: string; items: string[] }[];
};

const eventLogos: Record<string, string> = {
  "intramun-2026": logoIntraMUN,
  "synthesis-2026": logoSynthesis,
  "policy-x": logoPolicyX,
};

const subEvents: EventDetail[] = [
  {
    id: "intramun-2026",
    title: "IntraMUN 2026",
    subtitle: "Flagship MUN Conference",
    desc: "Simulating international and domestic governance. Step into the shoes of world leaders and tackle the most pressing global challenges.",
    committees: ["UNSC", "AIPPM", "UNHRC", "IPC Journalism", "IPC Photography", "Crisis Committee", "UNGA-DISEC", "ECOSOC"],
    topics: ["Global poverty", "Nuclear policy", "Constitutional law", "Gender-based violence"],
    date: "June 15–17, 2026",
    location: "Main Campus, CHRIST University",
    fullDescription:
      "IntraMUN 2026 is the flagship event of The Forum and recreates the Model United Nations experience through immersive simulations of international and domestic governance. The conference explores issues such as global poverty, nuclear policy, gender-based violence, and constitutional law. Designed for delegates of all experience levels, IntraMUN focuses on diplomacy, debate, negotiation, and leadership.",
    highlights: [
      {
        label: "Committees",
        items: ["UNSC", "AIPPM", "UNHRC", "IPC Journalism", "IPC Photography", "Crisis Committee", "UNGA-DISEC", "ECOSOC"],
      },
      {
        label: "Key Issues",
        items: ["Global poverty", "Nuclear policy", "Gender-based violence", "Constitutional law"],
      },
    ],
  },
  {
    id: "synthesis-2026",
    title: "Synthesis 2026",
    subtitle: "Advanced Debate Tournament",
    desc: "An arena for unconventional thinking. Challenge established norms, defend the indefensible, and push the boundaries of rhetorical skill.",
    subEvents: ["Devil's Advocate: The Heretic's Defence", "Ethical Gauntlet"],
    date: "August 20–22, 2026",
    location: "Central Block, CHRIST University",
    fullDescription:
      "Synthesis 2026 is a high-intensity debate event designed to push participants beyond conventional debating. Participants defend morally difficult positions, adapt to unexpected interruptions, engage in turncoat rounds, and participate in advanced ethical and geopolitical debates. The final stages involve policy debate requiring economic and political reasoning.",
    highlights: [
      {
        label: "Main Events",
        items: ["Devil's Advocate: The Heretic's Defence", "Ethical Gauntlet"],
      },
      {
        label: "What to Expect",
        items: [
          "Defending morally difficult positions",
          "Unexpected mid-round interruptions",
          "Turncoat rounds",
          "Advanced geopolitical and ethical debate",
          "Policy debate with economic reasoning",
        ],
      },
    ],
  },
  {
    id: "policy-x",
    title: "Policy X",
    subtitle: "Policy-Making Simulation",
    desc: "A rigorous simulation of domestic policy formulation. Draft, defend, and amend policies under extreme simulated pressure.",
    institutions: ["RBI", "DRDO", "NHRC", "Supreme Court"],
    rounds: ["Blackout Crisis Simulation", "Pitch and Defence", "Deadlock Negotiation", "Reso X", "Press Meets", "Fault Lines", "General Assembly"],
    date: "October 10–12, 2026",
    location: "R&D Block, CHRIST University",
    fullDescription:
      "Policy X is an immersive policymaking simulation involving institutions such as the RBI, DRDO, NHRC, and Supreme Court. Participants create policy responses, negotiate agreements, manage crises, answer press questions, and build final resolutions. Policy X emphasises strategic thinking, institutional negotiation, real-world governance, and actionable policymaking.",
    highlights: [
      {
        label: "Institutions",
        items: ["RBI", "DRDO", "NHRC", "Supreme Court"],
      },
      {
        label: "Simulation Rounds",
        items: ["Blackout Crisis Simulation", "Pitch and Defence", "Deadlock Negotiation", "Reso X", "Press Meets", "Fault Lines", "General Assembly"],
      },
    ],
  },
];

export default function TheForum() {
  const [selectedEvent, setSelectedEvent] = React.useState<EventDetail | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Back nav */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-14"
        >
          <Link href="/events">
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Back to Events
            </button>
          </Link>
        </motion.div>

        {/* Header */}
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Flagship Conference Platform</div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">The Forum</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              The Forum is the umbrella conference platform of the DPS MUN Society, home to three meticulously crafted competitive events. Each conference is built around a distinct discipline: diplomacy, debate, and policy.
            </p>
          </motion.div>
        </div>

        {/* Logo Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <div className="text-sm font-medium tracking-widest text-primary uppercase mb-3">The Forum</div>
            <p className="text-lg text-muted-foreground font-light">The flagship event ecosystem of DPS MUN Society.</p>
            <div className="mt-6 mx-auto w-16 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { logo: logoIntraMUN, alt: "IntraMUN 2026", anchor: "intramun-2026" },
              { logo: logoSynthesis, alt: "Synthesis 2026", anchor: "synthesis-2026" },
              { logo: logoPolicyX, alt: "Policy X 2026", anchor: "policy-x" },
            ].map(({ logo, alt, anchor }) => (
              <motion.button
                key={anchor}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={() => {
                  document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="group relative flex items-center justify-center p-8 rounded-2xl bg-black border border-primary/20 hover:border-primary/50 backdrop-blur-sm transition-colors duration-300 cursor-pointer overflow-hidden"
                style={{ boxShadow: "0 0 0 0 transparent" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 28px 4px hsl(43 74% 49% / 0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 0 transparent";
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(105deg, transparent 40%, hsl(43 74% 49% / 0.06) 50%, transparent 60%)",
                  }}
                />
                <img
                  src={logo}
                  alt={alt}
                  className="h-16 w-auto object-contain select-none relative z-10"
                  draggable={false}
                  loading="lazy"
                />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Sub-Event List */}
        <div className="space-y-16">
          {subEvents.map((event, index) => (
            <motion.div
              id={event.id}
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative group border border-white/10 bg-[#080808] hover:bg-[#0c0c0c] transition-colors duration-400 rounded-3xl overflow-hidden"
              style={{ scrollMarginTop: "96px" }}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/0 group-hover:bg-primary transition-colors duration-300 z-20" />

              {/* Full-card logo background */}
              {eventLogos[event.id] && (
                <img
                  src={eventLogos[event.id]}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
                  style={{
                    opacity: 0.14,
                    filter: "grayscale(15%) sepia(10%) brightness(1.2)",
                    transform: "scale(1.05)",
                  }}
                />
              )}

              {/* Dark readability overlay */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(105deg, rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.45) 100%)" }} />

              <div className="p-8 md:p-12 grid md:grid-cols-12 gap-8 md:gap-12 relative z-10">

                {/* Left col */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">{event.title}</h2>
                    <h3 className="text-lg text-primary mb-6">{event.subtitle}</h3>
                    <p className="text-muted-foreground leading-relaxed font-light text-lg mb-8">{event.desc}</p>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mb-8 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        {event.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link href={`/register?event=${event.id}`}>
                      <Button className="uppercase tracking-wide font-medium px-8 h-12">
                        Register Now
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="uppercase tracking-wide font-medium px-8 h-12 border-white/20 group/btn"
                      onClick={() => setSelectedEvent(event)}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>

                {/* Right col */}
                <div className="md:col-span-5 bg-black/20 rounded-2xl p-6 md:p-8 border border-white/5">
                  {event.committees && (
                    <div className="mb-6">
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Committees</h4>
                      <div className="flex flex-wrap gap-2">
                        {event.committees.slice(0, 4).map((c) => (
                          <span key={c} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm">{c}</span>
                        ))}
                        {event.committees.length > 4 && (
                          <span className="px-3 py-1 bg-primary/5 border border-primary/20 rounded text-sm text-primary">
                            +{event.committees.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {event.topics && (
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Key Topics</h4>
                      <ul className="space-y-2">
                        {event.topics.map((t) => (
                          <li key={t} className="text-sm font-light flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {event.subEvents && (
                    <div className="mb-6">
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Formats</h4>
                      <ul className="space-y-2">
                        {event.subEvents.map((t) => (
                          <li key={t} className="text-sm font-light flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {event.institutions && (
                    <div className="mb-6">
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Institutions</h4>
                      <div className="flex flex-wrap gap-2">
                        {event.institutions.map((c) => (
                          <span key={c} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm">{c}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {event.rounds && (
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Simulation Rounds</h4>
                      <div className="flex flex-wrap gap-2">
                        {event.rounds.slice(0, 4).map((c) => (
                          <span key={c} className="text-sm font-light text-muted-foreground border-b border-white/10 pb-0.5">{c}</span>
                        ))}
                        {event.rounds.length > 4 && (
                          <span className="text-sm font-light text-primary/70">+{event.rounds.length - 4} more</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Learn More Modal */}
      <Dialog open={!!selectedEvent} onOpenChange={(open) => { if (!open) setSelectedEvent(null); }}>
        <DialogContent className="bg-background border border-white/10 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-0">
          {selectedEvent && (
            <>
              <div className="p-8 pb-0">
                <DialogHeader>
                  <div className="text-xs text-primary uppercase tracking-widest mb-2 font-medium">
                    {selectedEvent.subtitle}
                  </div>
                  <DialogTitle className="text-3xl md:text-4xl font-serif font-bold text-left leading-tight">
                    {selectedEvent.title}
                  </DialogTitle>
                  <div className="flex flex-wrap gap-6 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      {selectedEvent.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {selectedEvent.location}
                    </div>
                  </div>
                </DialogHeader>
              </div>

              <div className="px-8 py-6 space-y-8">
                <p className="text-muted-foreground font-light leading-relaxed text-lg">
                  {selectedEvent.fullDescription}
                </p>

                <div className="space-y-6">
                  {selectedEvent.highlights.map((section) => (
                    <div key={section.label}>
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium">
                        {section.label}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {section.items.map((item) => (
                          <span
                            key={item}
                            className="px-4 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-sm font-light"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link href={`/register?event=${selectedEvent.id}`} onClick={() => setSelectedEvent(null)}>
                    <Button className="w-full h-12 uppercase tracking-wide font-medium">
                      Register for {selectedEvent.title}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
