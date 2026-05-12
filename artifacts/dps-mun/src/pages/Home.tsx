import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Globe, Users, Trophy, ChevronRight, Award, Building2, Lightbulb } from "lucide-react";
import heroBgVideo from "@assets/Not_just_debates._Not_just_resolutions.A_generation_of_voices__1778224666197.mp4";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }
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

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
          >
            <source src={heroBgVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8 flex flex-col items-center text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-widest uppercase mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            CHRIST (Deemed to be University)
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight leading-tight mb-8 max-w-5xl"
          >
            DPS MUN <span className="text-primary italic">Society</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl lg:text-2xl text-white/70 font-light max-w-2xl mb-14 leading-relaxed"
          >
            Fostering diplomacy, debate, leadership, and critical thinking. The official Model United Nations and Debate society of the Department of Professional Studies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-5"
          >
            <Link href="/events">
              <Button size="lg" className="h-14 px-10 text-base uppercase tracking-widest">
                Explore Events
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="outline" size="lg" className="h-14 px-10 text-base uppercase tracking-widest border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                Register Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats/Highlights */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Globe,
                title: "Global Perspective",
                desc: "Simulating international bodies and tackling complex geopolitical crises.",
              },
              {
                icon: Users,
                title: "Elite Network",
                desc: "Join a community of ambitious thinkers, debaters, and future leaders.",
              },
              {
                icon: Trophy,
                title: "Excellence",
                desc: "Award-winning delegations across national and international circuits.",
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group p-8 rounded-2xl border border-transparent hover:border-white/10 hover:bg-white/[0.02] transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-medium mb-4">{stat.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Christ University */}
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

      {/* About DPS */}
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
              {['ACCA', 'CPA', 'CFA', 'CIMA', 'CA'].map((cert) => (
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

      {/* CTA Section */}
      <section className="py-32 bg-primary/5 border-t border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Step into the Chamber</h2>
          <p className="text-lg text-muted-foreground mb-10 font-light">
            Your journey into international diplomacy and high-stakes debate begins here.
            Join the DPS MUN Society today.
          </p>
          <Link href="/register">
            <Button size="lg" className="h-14 px-10 text-lg uppercase tracking-wide group">
              Submit Application
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
