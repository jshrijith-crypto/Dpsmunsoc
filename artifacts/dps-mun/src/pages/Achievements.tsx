import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, ArrowRight } from "lucide-react";
import PageBackdrop from "@/components/layout/PageBackdrop";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE, delay },
  }),
};

const VIEWPORT = { once: true, margin: "-80px" };

const conferences = [
  {
    name: "Samskriti 25",
    host: "Alliance University, Karnataka",
    awards: [
      { rank: "First Place", delegates: "Aritro, Kaneesha & Gauransh" },
      { rank: "Second Place", delegates: "Ashmita, Vanshika & Jaanvi" },
    ],
  },
  {
    name: "Jigyasa 4.0",
    host: "Jain University",
    awards: [
      { rank: "Special Mention", delegates: "Jennifer Maria Tenny" },
      { rank: "Honourable Mention", delegates: "Uday Gaba" },
      { rank: "Verbal Mention", delegates: "Vivaan Boby Sebastian" },
    ],
  },
  {
    name: "DOC MUN 5.0",
    host: "Christ University",
    awards: [
      { rank: "Best Delegate", delegates: "Adharsh Arjun" },
      { rank: "High Commendation", delegates: "Yug Jain" },
      { rank: "Honourable Mention", delegates: "Havish Raam P & Shreyan Low" },
      {
        rank: "Verbal Mention",
        delegates:
          "B Bhanu Harini, A Pratham Pai, Lionna Sharley & Shaurya Shah",
      },
    ],
  },
  {
    name: "Media MUN 2.0",
    host: "",
    awards: [
      {
        rank: "Verbal & Honourable Mentions",
        delegates: "Multiple delegates",
      },
    ],
  },
  {
    name: "REVELATION 2026",
    host: "",
    awards: [
      { rank: "Special Mention", delegates: "A Pratham Pai & Pranav Menon" },
      { rank: "Honourable Mention", delegates: "Krishna MK" },
    ],
  },
  {
    name: "IR MUN 7.0",
    host: "",
    awards: [
      {
        rank: "Special Mention",
        delegates:
          "Vishanth Krishnamoorthy, Adharsh Arjun & Jennifer Maria Tenny",
      },
      { rank: "Honourable Mention", delegates: "Shriya" },
    ],
  },
  {
    name: "MCC MUN",
    host: "",
    awards: [
      { rank: "Best Delegate", delegates: "Adharsh Arjun" },
      {
        rank: "Honourable Mention",
        delegates:
          "Jennifer Maria Tenny, Prarthana Vargheese & Shreyan Low",
      },
    ],
  },
  {
    name: "CUBS MUN",
    host: "",
    awards: [
      { rank: "Best Delegate", delegates: "Jennifer Maria Tenny" },
      { rank: "High Commendation", delegates: "Shriya" },
    ],
  },
  {
    name: "Kristu Jayanti MUN",
    host: "",
    awards: [
      { rank: "Special Mention", delegates: "Jennifer Maria Tenny" },
    ],
  },
];

const additionalAchievements = [
  { text: "Lionna Sharley — Third Place at BLOSSOMS 25–26" },
  { text: "Prarthana Vargheese — Third Place at Verbattle 2025" },
];

const awardColors: Record<string, string> = {
  "Best Delegate": "border-l-amber-400/80 text-amber-400/90",
  "First Place": "border-l-amber-400/80 text-amber-400/90",
  "High Commendation": "border-l-primary/80 text-primary/90",
  "Second Place": "border-l-primary/80 text-primary/90",
  "Special Mention": "border-l-sky-400/60 text-sky-400/80",
  "Honourable Mention": "border-l-white/30 text-foreground/80",
  "Third Place": "border-l-orange-400/60 text-orange-400/70",
};

function awardStyle(rank: string) {
  for (const key of Object.keys(awardColors)) {
    if (rank.startsWith(key)) return awardColors[key];
  }
  return "border-l-white/20 text-muted-foreground";
}

export default function Achievements() {
  return (
    <div className="min-h-screen text-foreground relative">
      <PageBackdrop />

      {/* All page content sits above the fixed backdrop */}
      <div className="relative z-10">

        {/* ── HERO ── */}
        <section className="relative min-h-[65vh] flex items-center justify-center py-40 overflow-hidden">
          {/* Soft gold ambient glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full blur-[150px] opacity-20 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                variants={fadeUp}
                custom={0}
                initial="hidden"
                animate="visible"
                className="mb-8 flex items-center justify-center gap-4"
              >
                <div className="h-px w-12 bg-primary/40 hidden md:block" />
                <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">
                  2025–26 Academic Year
                </span>
                <div className="h-px w-12 bg-primary/40 hidden md:block" />
              </motion.div>

              <motion.h1
                variants={fadeUp}
                custom={0.1}
                initial="hidden"
                animate="visible"
                className="text-6xl md:text-8xl font-serif font-bold mb-6 leading-none"
              >
                MUNSOC
                <br />
                <span className="text-primary">Achievements</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={0.22}
                initial="hidden"
                animate="visible"
                className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mx-auto leading-relaxed"
              >
                A culture of excellence, leadership, and informed diplomacy —
                reflected across prestigious conferences throughout India.
              </motion.p>
            </div>
          </div>
        </section>

        {/* ── INTRO ── */}
        <section className="py-16 border-t border-white/[0.06]">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <motion.p
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed"
            >
              During the 2025–26 academic year, our delegates delivered
              commendable performances at multiple intercollegiate and
              state-level forums, earning first-place finishes, podium
              positions, special mentions, and executive board recognitions.
            </motion.p>
          </div>
        </section>

        {/* ── STATS ── */}
        <section className="py-24 border-y border-white/[0.06]">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "9+", label: "Conferences" },
                { value: "5", label: "Best Delegate Awards" },
                { value: "10+", label: "Special Mentions" },
                { value: "20+", label: "Podium Finishes" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  custom={i * 0.1}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT}
                >
                  <div className="text-5xl md:text-6xl font-serif text-primary mb-3">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONFERENCE CARDS ── */}
        <section className="py-24 md:py-40">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mb-16"
            >
              <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">
                Conference Results
              </span>
              <h2 className="text-4xl md:text-6xl font-serif">
                Excellence Across
                <br />
                The Circuit
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {conferences.map((conf, i) => (
                <motion.div
                  key={conf.name}
                  variants={fadeUp}
                  custom={(i % 3) * 0.1}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT}
                  className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-sm hover:border-primary/25 hover:bg-white/[0.05] transition-colors duration-300 flex flex-col"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-serif mb-1">{conf.name}</h3>
                    {conf.host && (
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">
                        {conf.host}
                      </p>
                    )}
                  </div>
                  <div className="space-y-4 flex-1">
                    {conf.awards.map((award, j) => (
                      <div
                        key={j}
                        className={`border-l-4 pl-4 ${awardStyle(award.rank)}`}
                      >
                        <div className="text-sm font-semibold uppercase tracking-wide mb-0.5">
                          {award.rank}
                        </div>
                        <div className="text-sm font-light text-muted-foreground">
                          {award.delegates}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ADDITIONAL ACHIEVEMENTS ── */}
        <section className="py-24 border-y border-white/[0.06]">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mb-12"
            >
              <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">
                Beyond MUN
              </span>
              <h2 className="text-4xl md:text-5xl font-serif">
                More Podiums,
                <br />
                More Pride
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {additionalAchievements.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i * 0.12}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT}
                  className="p-8 rounded-2xl bg-white/[0.03] border border-l-4 border-primary/30 border-l-primary/60 backdrop-blur-sm"
                >
                  <p className="text-lg font-light">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SPECIAL RECOGNITION ── */}
        <section className="py-24 md:py-40">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="text-center mb-16"
            >
              <span className="text-primary text-xs font-medium tracking-widest uppercase mb-4 block">
                Special Recognition
              </span>
              <h2 className="text-4xl md:text-5xl font-serif">
                Serving Beyond
                <br />
                The Dais
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="relative p-10 md:p-16 rounded-3xl bg-white/[0.03] border border-primary/20 backdrop-blur-sm text-center"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl md:text-4xl font-serif mb-6 mt-4">
                Abhinav Sivakumar
              </h3>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto mb-8">
                Widely recognized for his extensive contributions as an
                Executive Board member and judge across prestigious
                intercollegiate MUN conferences.
              </p>
              <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                {[
                  "DOC Intra MUN",
                  "Jigyasa 4.0",
                  "FMUN 2026",
                  "Kumaraguru MUN 3.0",
                  "KLELCB MUN 7.0",
                  "Dr. GKS Memorial School MUN",
                  "REVELATION 2026",
                  "DOC MUN 5.0",
                  "BITS Goa MUN",
                  "MCC MUN",
                ].map((conf) => (
                  <span
                    key={conf}
                    className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary/80 text-sm font-light tracking-wide"
                  >
                    {conf}
                  </span>
                ))}
              </div>
              <p className="text-base text-muted-foreground/70 font-light mt-8 max-w-xl mx-auto italic">
                His consistent presence across major conferences reflects his
                leadership, adjudication expertise, and strong reputation
                within the MUN circuit.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="py-32 border-t border-white/[0.06] relative overflow-hidden">
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-30 pointer-events-none"
            style={{ background: "hsl(var(--primary) / 0.4)" }}
          />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-5xl md:text-6xl font-serif mb-6">
                Write Your Chapter
              </h2>
              <p className="text-xl text-primary/80 font-light mb-12">
                Every award here started with one delegate stepping up to the
                podium.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors duration-300"
              >
                Register Now <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  );
}
