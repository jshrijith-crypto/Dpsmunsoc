import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Globe, Users, Trophy, ChevronRight } from "lucide-react";
import heroBgVideo from "@assets/Not_just_debates._Not_just_resolutions.A_generation_of_voices__1778224666197.mp4";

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
