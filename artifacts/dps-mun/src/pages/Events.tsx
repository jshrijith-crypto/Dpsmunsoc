import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { ArrowRight } from "lucide-react";

const primaryEvents = [
  {
    id: "the-forum",
    href: "/events/the-forum",
    eyebrow: "Flagship Conference Platform",
    title: "The Forum",
    description:
      "The Forum is the flagship conference platform of the DPS MUN Society, hosting three distinct competitive events: IntraMUN, Synthesis, and Policy X. Each event is designed to challenge delegates through rigorous simulation, debate, and policy formulation.",
    tags: ["IntraMUN 2026", "Synthesis 2026", "Policy X"],
    cta: "Explore The Forum",
  },
  {
    id: "future-mun",
    href: "/events/future-mun",
    eyebrow: "Intercollegiate MUN Conference",
    title: "Future MUN",
    description:
      "Future MUN is an intercollegiate Model United Nations conference hosted at CHRIST (Deemed to be University), Bangalore. Bringing together delegates from institutions across the country, it offers an immersive environment of diplomacy, debate, and intellectual exchange.",
    tags: ["Intercollegiate", "10th Edition", "CHRIST University"],
    cta: "Explore Future MUN",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function Events() {
  React.useEffect(() => {
    const anchor = sessionStorage.getItem("scrollTo");
    if (anchor) {
      sessionStorage.removeItem("scrollTo");
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Header */}
        <div className="max-w-4xl mb-24">
          <motion.div {...fadeInUp}>
            <div className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Our Events</div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">The Conference Ecosystem</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              Two distinct platforms, each designed to challenge, inspire, and shape the next generation of diplomats and debaters.
            </p>
          </motion.div>
        </div>

        {/* Primary Event Cards */}
        <div className="space-y-10">
          {primaryEvents.map((event, index) => (
            <motion.div
              key={event.id}
              id={event.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative group border border-white/10 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 rounded-3xl overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/0 group-hover:bg-primary transition-colors duration-400" />

              <div className="p-10 md:p-14 grid md:grid-cols-12 gap-10 md:gap-14 items-center">

                {/* Left: text */}
                <div className="md:col-span-8 flex flex-col gap-8">
                  <div>
                    <p className="text-xs font-medium tracking-widest text-primary uppercase mb-4">{event.eyebrow}</p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">{event.title}</h2>
                    <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">{event.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-sm text-muted-foreground font-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <Link href={event.href}>
                      <Button className="uppercase tracking-wide font-medium px-10 h-12 group/btn">
                        {event.cta}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Right: decorative index */}
                <div className="md:col-span-4 flex items-center justify-center md:justify-end">
                  <div className="text-[120px] md:text-[160px] font-serif font-bold text-white/[0.03] group-hover:text-white/[0.055] transition-colors duration-500 leading-none select-none">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
