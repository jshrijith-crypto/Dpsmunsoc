import React, { useRef, useState, useCallback } from "react";
import { Link } from "wouter";
import { motion, useSpring, useTransform, motionValue } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ChevronLeft,
  Users,
  Building2,
  School,
  Clock,
  Globe,
  Mic2,
  Star,
  Scale,
  Network,
} from "lucide-react";
import fmunLogo from "@assets/Untitled_design_(7)_1781421148886.png";

const stats = [
  { icon: Users, value: "500+", label: "Delegates" },
  { icon: Building2, value: "15+", label: "Institutions" },
  { icon: School, value: "20+", label: "Schools" },
  { icon: Clock, value: "3", label: "Days of Debate" },
];

const experiences = [
  {
    icon: Globe,
    title: "Diplomacy",
    desc: "Navigate international relations and craft resolutions that reflect real-world geopolitical complexity.",
  },
  {
    icon: Mic2,
    title: "Debate",
    desc: "Sharpen your oratory, defend your position, and engage in high-calibre intellectual discourse.",
  },
  {
    icon: Star,
    title: "Leadership",
    desc: "Chair sessions, lead blocs, and develop the executive presence that defines great leaders.",
  },
  {
    icon: Scale,
    title: "Negotiation",
    desc: "Build consensus across competing interests and turn disagreement into actionable policy.",
  },
  {
    icon: Network,
    title: "Networking",
    desc: "Connect with delegates from leading institutions and build relationships that extend beyond the conference.",
  },
];

const committees = [
  { abbr: "UNSC", full: "UN Security Council" },
  { abbr: "UNGA", full: "UN General Assembly" },
  { abbr: "UNHRC", full: "UN Human Rights Council" },
  { abbr: "AIPPM", full: "All India Political Parties Meet" },
  { abbr: "ICC", full: "International Criminal Court" },
  { abbr: "WHO", full: "World Health Organisation" },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

export default function FutureMUN() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setParallax({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden">

      {/* Page background watermark */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-end overflow-hidden">
        <img
          src={fmunLogo}
          alt=""
          aria-hidden="true"
          className="w-[70vw] max-w-3xl h-auto object-contain opacity-[0.05] select-none"
          style={{ filter: "blur(2px) sepia(40%) brightness(1.3)", transform: "translate(15%, -5%)" }}
        />
      </div>

      <div className="relative z-10 pt-24 pb-32">

        {/* Back nav */}
        <div className="container mx-auto px-4 md:px-8">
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
        </div>

        {/* ─── HERO ─── */}
        <section
          ref={heroRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="container mx-auto px-4 md:px-8 mb-28"
        >
          <div className="grid md:grid-cols-2 gap-12 md:gap-8 items-center min-h-[60vh]">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs font-medium tracking-[0.3em] text-primary uppercase mb-5">
                Intercollegiate MUN Conference
              </p>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-none mb-8 tracking-tight">
                Future{" "}
                <span className="text-primary">MUN</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed mb-10 max-w-lg">
                A conference experience shaped by diplomacy, debate, leadership,
                and intellectual exchange at CHRIST University.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/register?event=future-mun">
                  <Button className="uppercase tracking-wide font-medium px-8 h-12 group">
                    Register Now
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="uppercase tracking-wide font-medium px-8 h-12 border-white/20"
                  onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Learn More
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 text-sm text-muted-foreground">
                {[
                  { label: "Date", value: "2026 — TBA" },
                  { label: "Venue", value: "CHRIST University" },
                  { label: "Location", value: "Bangalore, India" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-widest text-primary/60">{label}</span>
                    <span className="font-medium text-foreground/80">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center relative"
            >
              {/* Ambient glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse 60% 50% at 50% 50%, hsl(43 74% 49% / 0.15) 0%, transparent 70%)",
                  filter: "blur(20px)",
                }}
              />

              {/* Floating + parallax logo */}
              <motion.img
                src={fmunLogo}
                alt="Future MUN"
                animate={{ y: [0, -14, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                style={{
                  x: parallax.x,
                  y: parallax.y,
                  transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
                }}
                className="relative z-10 w-full max-w-sm md:max-w-md h-auto object-contain select-none drop-shadow-2xl"
                draggable={false}
              />
            </motion.div>
          </div>
        </section>

        {/* Gold divider */}
        <div className="container mx-auto px-4 md:px-8 mb-24">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-px origin-left"
            style={{ background: "linear-gradient(90deg, hsl(43 74% 49% / 0.5), hsl(43 74% 49% / 0.1) 60%, transparent)" }}
          />
        </div>

        {/* ─── STATS ─── */}
        <section className="container mx-auto px-4 md:px-8 mb-28">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={label}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col items-center text-center overflow-hidden cursor-default"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                  backdropFilter: "blur(12px)",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 28px 0 hsl(43 74% 49% / 0.12)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: "linear-gradient(135deg, hsl(43 74% 49% / 0.06) 0%, transparent 60%)" }} />
                <Icon className="w-6 h-6 text-primary mb-4" strokeWidth={1.5} />
                <p className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-1">{value}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── EXPERIENCE ─── */}
        <section id="experience" className="container mx-auto px-4 md:px-8 mb-28">
          <motion.div {...fadeUp} className="mb-14">
            <p className="text-xs font-medium tracking-[0.3em] text-primary uppercase mb-4">The FMUN Experience</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight max-w-xl">
              What You Gain as a Delegate
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {experiences.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative rounded-2xl border border-white/10 p-7 overflow-hidden cursor-default${i === 4 ? " sm:col-span-2 lg:col-span-1" : ""}`}
                style={{ background: "rgba(8,8,8,0.7)", backdropFilter: "blur(8px)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px hsl(43 74% 49% / 0.12)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = "hsl(43 74% 49% / 0.3)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse 80% 60% at 10% 20%, hsl(43 74% 49% / 0.07) 0%, transparent 70%)" }} />
                <div className="w-10 h-10 rounded-xl border border-primary/20 flex items-center justify-center mb-5 group-hover:border-primary/50 transition-colors duration-300"
                  style={{ background: "hsl(43 74% 49% / 0.08)" }}>
                  <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gold divider */}
        <div className="container mx-auto px-4 md:px-8 mb-24">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-px origin-right"
            style={{ background: "linear-gradient(90deg, transparent, hsl(43 74% 49% / 0.1) 40%, hsl(43 74% 49% / 0.5))" }}
          />
        </div>

        {/* ─── COMMITTEES ─── */}
        <section className="container mx-auto px-4 md:px-8 mb-28">
          <motion.div {...fadeUp} className="mb-14">
            <p className="text-xs font-medium tracking-[0.3em] text-primary uppercase mb-4">Committees</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Where Debate Happens</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {committees.map(({ abbr, full }, i) => (
              <motion.div
                key={abbr}
                {...fadeUp}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-white/10 p-6 overflow-hidden cursor-default"
                style={{ background: "rgba(8,8,8,0.6)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 0 0 1px hsl(43 74% 49% / 0.4), 0 8px 24px hsl(43 74% 49% / 0.1)";
                  el.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, hsl(43 74% 49% / 0.06) 0%, transparent 50%)" }} />
                <p className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2 relative z-10">{abbr}</p>
                <p className="text-sm text-muted-foreground font-light relative z-10">{full}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="container mx-auto px-4 md:px-8">
          <motion.div
            {...fadeUp}
            className="relative rounded-3xl overflow-hidden border border-white/10 p-12 md:p-20 text-center"
            style={{ background: "rgba(8,8,8,0.8)" }}
          >
            {/* CTA background logo */}
            <img
              src={fmunLogo}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
              style={{ opacity: 0.04, filter: "blur(1px)", transform: "scale(1.1)" }}
            />
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, hsl(43 74% 49% / 0.08) 0%, transparent 70%)" }} />

            {/* Gold lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px"
              style={{ background: "linear-gradient(90deg, transparent, hsl(43 74% 49% / 0.6), transparent)" }} />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-px"
              style={{ background: "linear-gradient(90deg, transparent, hsl(43 74% 49% / 0.6), transparent)" }} />

            <div className="relative z-10">
              <p className="text-xs font-medium tracking-[0.3em] text-primary uppercase mb-6">Register Today</p>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                Be Part of Something Bigger
              </h2>
              <p className="text-xl text-muted-foreground font-light mb-12 max-w-xl mx-auto">
                Register now and begin your FMUN journey.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/register?event=future-mun">
                  <Button className="uppercase tracking-wide font-medium px-10 h-12 group">
                    Register Now
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="uppercase tracking-wide font-medium px-10 h-12 border-white/20">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
