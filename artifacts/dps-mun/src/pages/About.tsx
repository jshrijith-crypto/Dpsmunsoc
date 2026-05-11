import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Globe, Award, Users, Star, BookOpen, Target, 
  ExternalLink, ArrowRight, ChevronRight, CheckCircle2, 
  MapPin, Clock, Calendar, Shield, Sparkles, Building2, Lightbulb
} from "lucide-react";
import { SiInstagram } from "react-icons/si";
import PageBackdrop from "@/components/layout/PageBackdrop";

// Reusable animation variants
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

const lineReveal = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function About() {
  return (
    <div className="min-h-screen text-foreground overflow-hidden selection:bg-primary/30 selection:text-primary-foreground relative">
      <PageBackdrop />

      {/* SECTION 1 — HERO */}
      <section className="relative min-h-[100dvh] flex items-center justify-center py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-40 mix-blend-screen pointer-events-none"
            style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)' }}
          />
          {/* Animated floating ambient dots */}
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
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">10th Edition</span>
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">Est. 2013</span>
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">National-Level Conference</span>
              <div className="h-[1px] w-12 bg-primary/40 hidden md:block" />
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-6 leading-none tracking-tight">
              Future MUN
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-2xl md:text-4xl font-serif italic text-primary/90 mb-8 max-w-3xl mx-auto leading-tight">
              A decade of diplomacy, debate, and discovery.
            </motion.p>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
              Hosted by the Department of Professional Studies, CHRIST (Deemed to be University), Bangalore.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — CHRIST UNIVERSITY */}
      <section className="py-24 md:py-40 relative border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-8"
            >
              <div>
                <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">About Christ University</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight">
                  Excellence & Service<br/>Since 1969
                </h2>
              </div>
              <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
                <p>
                  Nestled in the heart of Bangalore, CHRIST (Deemed to be University) has spent decades shaping minds, building character, and inspiring meaningful change.
                </p>
                <p>
                  Guided by the vision of St. Kuriakose Elias Chavara and the motto 'Excellence and Service,' the university has become one of India's most respected academic institutions.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-6 grid gap-6"
            >
              {[
                { value: "1969", label: "Year Founded" },
                { value: "#90", label: "NIRF Ranking 2024" },
                { value: "UGC · AICTE · MHRD", label: "Recognised By" }
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  variants={fadeInUp}
                  className="p-8 rounded-2xl bg-white/[0.02] border border-primary/20 backdrop-blur-sm hover:border-primary/40 transition-colors"
                >
                  <div className="text-4xl md:text-5xl font-serif text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-32 max-w-4xl mx-auto text-center relative"
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[8rem] text-primary/20 font-serif leading-none select-none">"</div>
            <p className="text-3xl md:text-5xl font-serif text-foreground/90 italic leading-tight relative z-10">
              Education should go beyond the classroom and leave the world better than it was found.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — DEPARTMENT OF PROFESSIONAL STUDIES */}
      <section className="py-24 md:py-40 relative bg-black border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 max-w-3xl mx-auto"
          >
            <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">About DPS</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Where Commerce<br/>Meets Ambition</h2>
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
              What began in 2002 as the Centre for Career Advancement evolved into a dynamic professional ecosystem built to prepare students for the real world — not just examinations.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8">
              {['ACCA', 'CPA', 'CFA', 'CIMA', 'CA'].map((cert, i) => (
                <motion.div 
                  key={cert}
                  variants={fadeInUp}
                  className="px-8 py-4 rounded-xl bg-white/[0.02] border border-primary/30 text-primary font-medium tracking-widest text-lg backdrop-blur-sm"
                >
                  {cert}
                </motion.div>
              ))}
            </div>
            <p className="text-center text-muted-foreground text-sm uppercase tracking-widest">
              Globally recognised pathways integrated with academic excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-24 max-w-6xl mx-auto">
            {[
              {
                icon: <Building2 className="w-8 h-8 text-primary" />,
                title: "Industry Ready",
                desc: "Practical exposure, professional confidence, and future-focused learning."
              },
              {
                icon: <Lightbulb className="w-8 h-8 text-primary" />,
                title: "Dynamic Learning",
                desc: "An education model that evolves with the changing world."
              },
              {
                icon: <Award className="w-8 h-8 text-primary" />,
                title: "Professional Edge",
                desc: "Bridging academics with global industry standards."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-serif mb-4">{feature.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <p className="text-2xl md:text-3xl font-serif text-primary/90 italic max-w-4xl mx-auto leading-relaxed">
              "DPS believes education should empower students to make meaningful impact wherever they go."
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — DPS DEBATING & MUN SOCIETY */}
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
                The Department of Professional Studies (DPS) Debate and MUN Society at CHRIST (Deemed to be University) is a student-led organization dedicated to fostering diplomacy, leadership, and public speaking through debate, policy simulation, and critical discourse. Through flagship initiatives such as IntraMUN, Synthesis, PolicyX, and the training series "MUN Ki Baat," the society promotes analytical thinking, negotiation, and practical policymaking.
              </p>
              <p>
                Its flagship conference, Future MUN (FMUN), has grown into one of the largest MUN conferences in South India, hosting over 500 delegates across multiple committees. With consistent achievements at prestigious intercollegiate platforms, the society continues to cultivate globally aware leaders equipped for meaningful dialogue and change.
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
            {['Public Speaking', 'Diplomacy', 'Negotiation', 'Critical Thinking', 'Leadership', 'Research'].map((skill, i) => (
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
              <ul className="space-y-4">
                {['IntraMUN', 'Synthesis', 'Workshops', 'Debates', 'Conferences'].map((item) => (
                  <li key={item} className="flex items-center gap-4 text-lg font-light">
                    <CheckCircle2 className="w-5 h-5 text-primary/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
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
                {['Mentorship', 'Welcoming Culture', 'Friendships', 'Collaboration', 'Personal Growth'].map((item) => (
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
              "Some of the world's biggest problems begin getting solved around a table — one well-researched speech at a time."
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

      {/* SECTION 6 — ABOUT FUTURE MUN (centerpiece) */}
      <section className="py-24 md:py-40 relative">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-primary text-xs font-medium tracking-widest uppercase mb-6 block">The Conference</span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] tracking-tight">
              Some Events Are Just Events.<br/>
              <span className="text-primary">Future MUN Is<br/>Something More.</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24 text-center max-w-3xl mx-auto"
          >
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              Founded in 2013 with a simple yet powerful belief: students deserve spaces where global conversations become personal experiences.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="mb-32 relative py-12">
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/10 hidden md:block -translate-y-1/2"></div>
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-4 gap-8 relative z-10"
            >
              {[
                { year: "2013", event: "FMUN Founded" },
                { year: "2018", event: "Expanded National Participation" },
                { year: "2023", event: "Growing Delegate Network" },
                { year: "2026", event: "10th Edition", active: true }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="text-center md:text-left relative">
                  <div className={`w-4 h-4 rounded-full mx-auto md:mx-0 mb-6 ${item.active ? 'bg-primary shadow-[0_0_20px_rgba(var(--primary),0.6)] scale-125' : 'bg-white/20'}`}></div>
                  <div className={`text-3xl font-serif mb-2 ${item.active ? 'text-primary' : 'text-foreground'}`}>{item.year}</div>
                  <div className={`text-sm tracking-wide ${item.active ? 'text-primary/80 font-medium' : 'text-muted-foreground font-light'}`}>{item.event}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-2xl font-serif italic text-primary/90 mb-8">FMUN is more than resolutions and gavels. It's about:</p>
              <div className="space-y-6">
                {[
                  "entering rooms filled with strangers",
                  "discovering perspectives you never considered",
                  "defending ideas with confidence",
                  "collaborating across differences",
                  "leaving changed"
                ].map((text, i) => (
                  <motion.div 
                    key={i}
                    variants={lineReveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex items-center gap-4 border-b border-white/5 pb-6 text-lg md:text-xl font-light text-muted-foreground"
                  >
                    <div className="w-8 h-[1px] bg-primary/50"></div>
                    {text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-12 rounded-3xl bg-white/[0.02] border border-primary/20 backdrop-blur-sm text-center"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[6rem] text-primary/20 font-serif leading-none">"</div>
              <p className="text-3xl md:text-4xl font-serif text-foreground leading-tight relative z-10">
                Walk into a committee as delegates. Leave with perspectives that stay for life.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="w-8 h-8 text-primary" />,
                title: "Beginner Friendly",
                desc: "Accessible for first-time delegates."
              },
              {
                icon: <BookOpen className="w-8 h-8 text-primary" />,
                title: "Intellectually Rich",
                desc: "Meaningful agendas and engaging debate."
              },
              {
                icon: <Globe className="w-8 h-8 text-primary" />,
                title: "Human-Centered",
                desc: "Built around collaboration, growth, and connection."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-black border border-white/[0.05] backdrop-blur-sm text-center"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif mb-4">{feature.title}</h3>
                <p className="text-muted-foreground font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — FMUN X HIGHLIGHT */}
      <section className="relative py-40 md:py-60 flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-80"></div>
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3] 
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/30 blur-[100px]"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-7xl md:text-9xl lg:text-[12rem] font-serif font-bold text-white leading-none tracking-tighter mb-4 drop-shadow-[0_0_30px_rgba(var(--primary),0.3)]">
              FMUN
            </h2>
            <div className="text-3xl md:text-5xl font-serif text-primary mb-8">2026</div>
            <p className="text-xl md:text-3xl text-white/80 font-light mb-16 tracking-wide">
              The most ambitious edition yet.
            </p>
            
            <a 
              href="https://www.instagram.com/future_mun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/[0.03] border border-primary/30 text-primary font-medium hover:bg-white/[0.08] hover:border-primary/60 transition-all backdrop-blur-md"
            >
              <SiInstagram className="w-5 h-5" />
              <span>@future_mun</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8 — WHY MUN MATTERS */}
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
              Model United Nations develops more than speakers.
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
              "FMUN exists to shape thoughtful individuals capable of creating meaningful change — locally and globally."
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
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
            <h2 className="text-5xl md:text-7xl font-serif mb-8 text-white">Join The Legacy</h2>
            <p className="text-xl md:text-2xl text-primary/80 font-light mb-16">
              Step into ten years of diplomacy, leadership, and unforgettable conversations.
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
