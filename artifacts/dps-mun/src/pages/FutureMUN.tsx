import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { ArrowRight, ChevronLeft } from "lucide-react";
import futureMunLogo from "@assets/ChatGPT_Image_Jun_14,_2026,_04_21_21_PM_1781434482726.png";

const sections = [
  {
    eyebrow: "Section 01",
    title: "The Experience",
    body: "Future MUN takes place at the Central Campus of CHRIST (Deemed to be University), Bangalore, bringing together delegates passionate about discussion, negotiation, and global affairs. Over the course of the conference, participants engage in immersive committee simulations, collaborative problem solving, and high-level debate designed to reflect real-world diplomacy.",
  },
  {
    eyebrow: "Section 02",
    title: "A Decade of Dialogue",
    body: "FMUN 2026 marked the 10th edition of the conference, representing years of planning, growth, and community building. What delegates experience during the conference is the result of months of preparation, collaboration, and commitment from the organising team. The conference has evolved into a platform that encourages critical thinking, leadership, and meaningful conversation among students from diverse backgrounds.",
  },
  {
    eyebrow: "Section 03",
    title: "Beyond Committee Sessions",
    body: "Future MUN extends beyond formal debate. The conference atmosphere is built around interaction, teamwork, networking, and shared learning. From committee discussions to informal conversations across campus, the experience is designed to leave delegates with stronger perspectives, greater confidence, and lasting connections.",
  },
  {
    eyebrow: "Section 04",
    title: "The Culture",
    body: "The DPS Debate and MUN Society has consistently cultivated a culture of diplomacy, research, and public speaking through conferences, workshops, and intercollegiate participation. Future MUN reflects that culture through its emphasis on professionalism, inclusivity, intellectual engagement, and delegate growth.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

export default function FutureMUN() {
  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl">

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

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-28"
        >
          <div className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Intercollegiate MUN Conference</div>
          <img
            src={futureMunLogo}
            alt="Future MUN"
            className="future-mun-logo w-64 md:w-80 lg:w-96 h-auto object-contain mb-8"
            style={{ filter: "drop-shadow(0 0 24px hsl(43 74% 49% / 0.18))" }}
            draggable={false}
          />
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl">
            A conference experience shaped by diplomacy, debate, leadership, and intellectual exchange at CHRIST University.
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-gradient-to-r from-primary/30 via-white/10 to-transparent mb-28 origin-left"
        />

        {/* Sections */}
        <div className="space-y-24">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              {...fadeInUp}
              transition={{ duration: 0.65, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-12 gap-8 md:gap-14"
            >
              <div className="md:col-span-4">
                <p className="text-xs font-medium tracking-widest text-primary/60 uppercase mb-3">{section.eyebrow}</p>
                <h2 className="text-2xl md:text-3xl font-serif font-bold leading-snug">{section.title}</h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-lg text-muted-foreground font-light leading-relaxed">{section.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-gradient-to-r from-transparent via-white/10 to-primary/30 mt-28 mb-24 origin-right"
        />

        {/* CTA */}
        <motion.div
          {...fadeInUp}
          className="text-center"
        >
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            Join a conference environment where ideas are challenged, perspectives evolve, and diplomacy comes alive.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register?event=future-mun">
              <Button className="uppercase tracking-wide font-medium px-10 h-12 group">
                Register Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="uppercase tracking-wide font-medium px-10 h-12 border-white/20">
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
