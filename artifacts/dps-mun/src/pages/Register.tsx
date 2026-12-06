import React from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { registrationAvailability } from "@workspace/api-zod";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";

const cardClass = "relative flex flex-col items-start rounded-3xl p-8 md:p-10 overflow-hidden";
const cardStyle = {
  background: "rgba(0,0,0,0.18)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(212,175,55,0.22)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.22), 0 0 12px rgba(212,175,55,0.04)",
};
const lockedCardStyle = {
  ...cardStyle,
  background: "rgba(0,0,0,0.84)",
  border: "1px solid rgba(143,126,90,0.24)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.24)",
};
const actionClass = "mt-auto w-full h-12 shrink-0 uppercase tracking-widest text-sm font-medium gap-2";

function RegistrationStatus({ open }: { open: boolean }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase mb-8"
      style={open
        ? { background: "rgba(212,175,55,0.12)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.22)" }
        : { background: "#211c14", color: "#baac90", border: "1px solid #453a28" }}
    >
      {!open && <LockKeyhole className="h-3 w-3" aria-hidden="true" />}
      {open ? "Registrations Open" : "Registrations Closed"}
    </div>
  );
}

export default function Register() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const forumOpen = registrationAvailability.forum.registrationOpen;
  const futureMunOpen = registrationAvailability.futureMun.registrationOpen;
  const showClosureMessage = !forumOpen && new URLSearchParams(search).get("forum") === "closed";

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-32">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="text-xs font-medium tracking-widest text-primary uppercase mb-4">
            DPS MUNSOC 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Registration Hub
          </h1>
          <p className="text-xl text-muted-foreground font-light">
            Select a conference to begin your registration.
          </p>
        </motion.div>

        {showClosureMessage && (
          <p role="status" className="mx-auto mb-6 max-w-5xl rounded-lg border border-primary/20 bg-black/60 px-4 py-3 text-center text-sm text-foreground">
            Forum registrations are currently closed.
          </p>
        )}

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: forumOpen ? 0.15 : 0.25 }}
            className={`group ${cardClass} ${forumOpen ? "cursor-pointer" : "pointer-events-none"}`}
            style={forumOpen ? cardStyle : lockedCardStyle}
            whileHover={forumOpen ? { scale: 1.02 } : undefined}
            onClick={forumOpen ? () => navigate("/register/forum") : undefined}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <RegistrationStatus open={forumOpen} />

            <h2 className={`text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight${forumOpen ? "" : " text-[#bfb5a3]"}`}>
              The Forum 2026
            </h2>
            <p className={`font-light leading-relaxed mb-6 ${forumOpen ? "text-muted-foreground" : "text-[#a69c8a]"}`}>
              The Forum consists of three flagship events:
            </p>
            <ul className="space-y-2 mb-10">
              {["IntraMUN 2026", "Synthesis 2026", "PolicyX 2026"].map((e) => (
                <li key={e} className="flex items-center gap-3 text-sm">
                  <span className={`w-1 h-1 rounded-full flex-shrink-0 ${forumOpen ? "bg-primary" : "bg-[#786a4f]"}`} />
                  <span className={forumOpen ? "text-foreground/80" : "text-[#a69c8a]"}>{e}</span>
                </li>
              ))}
            </ul>

            {forumOpen ? (
              <Button
                className={actionClass}
                onClick={(e) => { e.stopPropagation(); navigate("/register/forum"); }}
              >
                Enter Registration
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button type="button" disabled className={`${actionClass} border-[#453a28] bg-[#17140f] text-[#a69c8a] disabled:opacity-100`}>
                Registrations Closed
              </Button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className={cardClass}
            style={cardStyle}
          >
            <RegistrationStatus open={futureMunOpen} />

            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight">
              Future MUN 2027
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-10">
              Early Bird Individual Registration · January 27–29, 2027
            </p>

            {futureMunOpen ? (
              <Button asChild className={actionClass}>
                <Link href="/register/future-mun">Register Now <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
              </Button>
            ) : (
              <Button type="button" disabled className={actionClass}>Registrations Closed</Button>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
