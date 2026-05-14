import React from "react";
import { motion } from "framer-motion";
import PageBackdrop from "@/components/layout/PageBackdrop";

const PHOTO_POSITION: Record<string, string> = {
  "Nipunita K Sarma": "center 15%",
  "Varun": "center 20%",
  "Samruddha": "center 35%",
  "B Bhanu Harini": "center 55%",
};

const PHOTOS: Record<string, string> = {
  "B Bhanu Harini": "/team/b-bhanu-harini.jpeg",
  "Keshav Agarwal": "/team/keshav-agarwal.jpeg",
  "Rituraj Chowdhury": "/team/rituraj-chowdhury.png",
  "Nipunita K Sarma": "/team/nipunita-k-sarma.jpeg",
  "Adharsh Arjun": "/team/adharsh-arjun.jpeg",
  "Jennifer Maria Tenny": "/team/jennifer-maria-tenny.jpeg",
  "Sarah Bohra": "/team/sarah-bohra.jpeg",
  "Yash Thakkar": "/team/yash-thakkar.jpeg",
  "Vibha Jain": "/team/vibha-jain.jpeg",
  "Varun": "/team/ps-varun-kumar.jpeg",
  "Nirav": "/team/nirav-jain.jpeg",
  "Pranav": "/team/pranav-menon.jpeg",
  "Alaina": "/team/alaina-darique.jpeg",
  "Upendhar": "/team/upendhar.jpeg",
  "Samruddha": "/team/samruddha-k.jpeg",
};

const teamStructure = [
  {
    role: "Convener",
    members: ["B Bhanu Harini"],
    maxCols: 1,
  },
  {
    role: "Deputy Convener",
    members: ["Keshav Agarwal"],
    maxCols: 1,
  },
  {
    role: "Chief Secretaries",
    members: ["Rituraj Chowdhury", "Nipunita K Sarma"],
    maxCols: 2,
  },
  {
    role: "Joint Secretariat",
    members: [
      "Adharsh Arjun",
      "Jennifer Maria Tenny",
      "Sarah Bohra",
      "Yash Thakkar",
      "Vibha Jain",
    ],
    maxCols: 5,
  },
  {
    role: "Council General",
    members: [
      "Varun",
      "Nirav",
      "Pranav",
      "Alaina",
      "Upendhar",
      "Samruddha",
      "Amrutha",
    ],
    maxCols: 4,
  },
];

function getInitials(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const GRID: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
};

const MAX_W: Record<number, string> = {
  1: "max-w-sm",
  2: "max-w-2xl",
  3: "max-w-4xl",
  4: "max-w-5xl",
  5: "max-w-6xl",
};

function MemberCard({ name, index, large }: { name: string; index: number; large?: boolean }) {
  const initials = getInitials(name);
  const photo = PHOTOS[name];
  const photoPosition = PHOTO_POSITION[name] ?? "center top";
  const avatarSize = large ? "w-44 h-44" : "w-36 h-36";
  const initialsSize = large ? "text-3xl" : "text-2xl";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col items-center"
    >
      {/* Glass card */}
      <div className="w-full rounded-[2rem] border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-sm px-8 pt-12 pb-10 flex flex-col items-center gap-7 transition-all duration-500 hover:border-primary/25 hover:bg-white/[0.06] hover:shadow-[0_0_60px_rgba(180,140,40,0.07),0_20px_60px_rgba(0,0,0,0.4)] hover:-translate-y-1">

        {/* Avatar */}
        <div className="relative flex-shrink-0">
          {/* Ambient glow */}
          <div className="absolute inset-0 rounded-full bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl scale-150" />
          {/* Spinning ring on hover */}
          <div
            className="absolute -inset-[5px] rounded-full border border-dashed border-primary/0 group-hover:border-primary/20 transition-all duration-700 group-hover:rotate-90"
            style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
          />
          {/* Solid ring */}
          <div className="absolute -inset-[3px] rounded-full border border-primary/0 group-hover:border-primary/50 transition-all duration-500 group-hover:scale-105" />

          {/* Circle */}
          <div
            className={`relative ${avatarSize} rounded-full overflow-hidden shadow-2xl`}
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {photo ? (
              <>
                <img
                  src={photo}
                  alt={name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: photoPosition }}
                />
                {/* Cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
              </>
            ) : (
              <>
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
                  }}
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span
                    className={`relative ${initialsSize} font-serif font-semibold text-primary/80 group-hover:text-primary tracking-widest select-none transition-colors duration-300`}
                  >
                    {initials}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Name */}
        <div className="text-center space-y-1">
          <h3
            className={`${large ? "text-xl md:text-2xl" : "text-lg md:text-xl"} font-serif font-semibold text-white/90 group-hover:text-primary transition-colors duration-300 leading-snug tracking-wide`}
          >
            {name}
          </h3>
          {/* Decorative underline */}
          <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent transition-all duration-500 mx-auto" />
        </div>
      </div>
    </motion.div>
  );
}

function SectionDivider({ role }: { role: string }) {
  return (
    <div className="text-center mb-16">
      <motion.div
        initial={{ opacity: 0, scaleX: 0.5 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-center gap-4 mb-6"
      >
        <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-primary/30" />
        <div className="w-1 h-1 rounded-full bg-primary/50" />
        <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-primary/30" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-2xl md:text-3xl lg:text-4xl font-serif font-semibold text-white/90 tracking-wide"
      >
        {role}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-4 h-px w-16 bg-gradient-to-r from-primary/60 to-primary/20 mx-auto"
      />
    </div>
  );
}

export default function Team() {
  return (
    <div className="min-h-screen pt-24 pb-48 relative">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center mb-36"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-primary uppercase mb-6 px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            Our People
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-[1.05]">
            The Secretariat
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
            Meet the dedicated individuals driving the vision and execution of the DPS MUN Society.
          </p>
        </motion.div>

        {/* Faculty Coordinator */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center mb-36"
        >
          {/* Section label */}
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/40" />
            <span className="text-[11px] font-semibold tracking-[0.3em] text-primary/70 uppercase">Faculty Coordinator</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/40" />
          </div>

          {/* Card */}
          <div className="relative group max-w-xs w-full">
            {/* Outer ambient glow */}
            <div className="absolute -inset-6 rounded-[3rem] bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl pointer-events-none" />
            {/* Gold border glow */}
            <div className="absolute -inset-px rounded-[2.5rem] border border-primary/30 group-hover:border-primary/60 transition-colors duration-500" />

            <div className="relative rounded-[2.5rem] border border-primary/20 bg-gradient-to-b from-primary/[0.06] via-white/[0.03] to-transparent backdrop-blur-sm px-10 pt-14 pb-12 flex flex-col items-center gap-8 transition-all duration-500 hover:shadow-[0_0_80px_rgba(180,140,40,0.1),0_30px_80px_rgba(0,0,0,0.5)] hover:-translate-y-1">

              {/* Avatar */}
              <div className="relative flex-shrink-0">
                {/* Ambient glow */}
                <div className="absolute inset-0 rounded-full bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl scale-150" />
                {/* Outer spinning ring */}
                <div
                  className="absolute -inset-[7px] rounded-full border border-primary/20 group-hover:border-primary/40 transition-all duration-700 group-hover:rotate-90"
                  style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
                />
                {/* Solid accent ring */}
                <div className="absolute -inset-[3px] rounded-full border border-primary/40 group-hover:border-primary/80 transition-all duration-500 group-hover:scale-105" />

                {/* Circle */}
                <div
                  className="relative w-48 h-48 rounded-full flex items-center justify-center shadow-2xl"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, rgba(180,140,40,0.12), rgba(255,255,255,0.03))",
                    border: "1px solid rgba(180,140,40,0.15)",
                  }}
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/15 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative text-4xl font-serif font-semibold text-primary/80 group-hover:text-primary tracking-widest select-none transition-colors duration-300">
                    VS
                  </span>
                </div>
              </div>

              {/* Name & role */}
              <div className="text-center space-y-3">
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-white/95 group-hover:text-primary transition-colors duration-300 leading-snug tracking-wide">
                  Dr. Vaishali Singh
                </h3>
                <div className="flex justify-center">
                  <span className="px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium tracking-widest uppercase">
                    Faculty Coordinator
                  </span>
                </div>
                {/* Decorative underline */}
                <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent transition-all duration-600 mx-auto" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* All sections */}
        <div className="space-y-36">
          {teamStructure.map((section) => (
            <div key={section.role} className="flex flex-col items-center">
              <SectionDivider role={section.role} />

              <div
                className={`grid ${GRID[section.maxCols] ?? GRID[4]} gap-6 md:gap-8 ${MAX_W[section.maxCols] ?? MAX_W[4]} w-full mx-auto`}
              >
                {section.members.map((name, i) => (
                  <MemberCard
                    key={name}
                    name={name}
                    index={i}
                    large={section.maxCols <= 2}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
