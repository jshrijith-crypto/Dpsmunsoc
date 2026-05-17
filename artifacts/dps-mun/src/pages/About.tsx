import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  Globe, Star, BookOpen, Target,
  ExternalLink, ArrowRight, CheckCircle2, Sparkles
} from "lucide-react";
import { SiInstagram } from "react-icons/si";
import PageBackdrop from "@/components/layout/PageBackdrop";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const EVENT_NAV = [
  { label: "IntraMUN", anchor: "the-forum" },
  { label: "Policy X", anchor: "the-forum" },
  { label: "Synthesis", anchor: "the-forum" },
  { label: "Future MUN", anchor: "future-mun" },
];

function EventNavList() {
  const [, navigate] = useLocation();

  function handleClick(anchor: string) {
    sessionStorage.setItem("scrollTo", anchor);
    navigate("/events");
  }

  return (
    <ul className="space-y-4">
      {EVENT_NAV.map(({ label, anchor }) => (
        <li key={label}>
          <button
            onClick={() => handleClick(anchor)}
            className="flex items-center gap-4 text-lg font-light w-full text-left group/item hover:text-primary transition-colors duration-200 cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5 text-primary/60 flex-shrink-0 group-hover/item:text-primary transition-colors duration-200" />
            <span>{label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <div className="min-h-screen text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary-foreground relative">
      <PageBackdrop />

      {/* SECTION 1: HERO */}
      <section className="relative min-h-[100dvh] flex items-center justify-center py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-40 mix-blend-screen pointer-events-none"
            style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)' }}
          />
          <motion.div 
            animate={{ 
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2] 
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-primary/60 blur-[1px]"
          />
          <motion.div 
            animate={{ 
              y: [0, 40, 0],
              opacity: [0.1, 0.5, 0.1] 
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-primary/50 blur-[2px]"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div variants={fadeInUp} className="mb-8 flex items-center justify-center gap-4 flex-wrap">
              <div className="h-[1px] w-12 bg-primary/40 hidden md:block" />
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">Est. 2013</span>
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">CHRIST University</span>
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">Dept. of Professional Studies</span>
              <div className="h-[1px] w-12 bg-primary/40 hidden md:block" />
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight tracking-tight">
              The Diplomatic Society
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-2xl md:text-4xl font-serif italic text-primary/90 mb-8 max-w-3xl mx-auto leading-tight">
              Where students become diplomats, debaters, and leaders.
            </motion.p>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
              A student-led society dedicated to diplomacy, critical discourse, and leadership, rooted in CHRIST (Deemed to be University), Bangalore.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* SECTION: DPS MUNSOC */}
      <section className="py-24 md:py-40 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-16 items-center mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">About DPS MUNSOC</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Built By Students.<br/>Driven By Ideas.</h2>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 space-y-6 text-lg text-muted-foreground font-light leading-relaxed"
            >
              <p>
                The Department of Professional Studies (DPS) Debate and MUN Society at CHRIST (Deemed to be University) is a student-led organisation focused on diplomacy, public speaking, negotiation, and critical discourse. Through debate, policy simulation, and Model United Nations conferences, the society creates a platform for students to develop confidence, analytical thinking, and leadership in high-pressure environments.
              </p>
              <p>
                The society is centred around two major initiatives each year. The Forum serves as the intra-departmental platform featuring IntraMUN, Synthesis, and PolicyX, offering students structured exposure to debate and diplomacy. Future MUN, the society's flagship inter-collegiate conference, brings together delegates from multiple institutions for immersive committee simulations and intellectual exchange.
              </p>
              <p>
                Beyond conferences, the society conducts workshops, training sessions, and mentorship initiatives that strengthen research, communication, negotiation, and decision-making skills. With a strong culture of collaboration and global awareness, DPS MUNSOC continues to cultivate students who are articulate, informed, and prepared for meaningful leadership beyond the classroom.
              </p>
            </motion.div>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 mb-24"
          >
            {['Public Speaking', 'Diplomacy', 'Negotiation', 'Critical Thinking', 'Leadership', 'Research'].map((skill) => (
              <motion.div 
                key={skill}
                variants={fadeInUp}
                className="px-6 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium tracking-wide backdrop-blur-sm"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-10 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm"
            >
              <h3 className="text-2xl font-serif mb-8 text-primary">What We Do</h3>
              <EventNavList />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-10 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm"
            >
              <h3 className="text-2xl font-serif mb-8 text-primary">What You Gain</h3>
              <ul className="space-y-4">
                {['Strategic Communication', 'Policy Analysis', 'Crisis Management', 'Committee Experience', 'Team Collaboration', 'Global Perspective'].map((item) => (
                  <li key={item} className="flex items-center gap-4 text-lg font-light">
                    <Star className="w-5 h-5 text-primary/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center relative mb-24"
          >
            <p className="text-3xl md:text-5xl font-serif text-foreground/90 italic leading-tight">
              "Some of the world's biggest problems begin getting solved around a table, one well-researched speech at a time."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <a 
              href="https://www.instagram.com/dps.munsoc"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-primary/30 hover:border-primary/60 transition-all duration-500 hover:bg-white/[0.04] backdrop-blur-sm w-full max-w-md"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 mb-6">
                <SiInstagram className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-2xl font-medium mb-3">@dps.munsoc</h4>
              <p className="text-primary font-medium flex items-center justify-center gap-2">
                Follow on Instagram <ExternalLink className="w-4 h-4" />
              </p>
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION: WHY IT MATTERS */}
      <section className="py-24 md:py-40 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">Impact</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Beyond Debate.<br/>Beyond Conferences.</h2>
            <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
              The society develops more than speakers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-32">
            {[
              {
                icon: <BookOpen className="w-6 h-6 text-primary" />,
                title: "Research",
                desc: "Develop rigorous analytical thinking through deep-dive topic preparation."
              },
              {
                icon: <Globe className="w-6 h-6 text-primary" />,
                title: "Diplomacy",
                desc: "Learn the art of negotiation, consensus-building, and cross-cultural empathy."
              },
              {
                icon: <Target className="w-6 h-6 text-primary" />,
                title: "Leadership",
                desc: "Build confidence in rooms that challenge, inspire, and demand your best."
              },
              {
                icon: <Sparkles className="w-6 h-6 text-primary" />,
                title: "Perspective",
                desc: "Gain global citizenship through collaboration with diverse minds."
              }
            ].map((impact, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex gap-6 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm"
              >
                <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  {impact.icon}
                </div>
                <div>
                  <h3 className="text-xl font-serif mb-3 text-foreground">{impact.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">{impact.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center max-w-4xl mx-auto"
          >
            <p className="text-2xl md:text-4xl font-serif italic text-primary/90 leading-relaxed">
              "The society exists to shape thoughtful individuals capable of creating meaningful change, locally and globally."
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION: FINAL CTA */}
      <section className="py-32 md:py-48 relative bg-black overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-60 pointer-events-none"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-serif mb-8 text-white">Join The Society</h2>
            <p className="text-xl md:text-2xl text-primary/80 font-light mb-16">
              Step into a community built on diplomacy, leadership, and ideas that matter.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/register" className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                Register Now <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link href="/events" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-primary/40 text-primary rounded-full font-medium text-lg hover:bg-primary/10 transition-colors flex items-center justify-center gap-2">
                Explore Events
              </Link>

              <Link href="/team" className="w-full sm:w-auto px-8 py-4 bg-transparent text-muted-foreground hover:text-foreground rounded-full font-medium text-lg transition-colors flex items-center justify-center gap-2">
                Meet The Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
