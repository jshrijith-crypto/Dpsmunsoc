import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, CheckCircle2, Loader2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

// ── Committees ─────────────────────────────────────────────────────────────────

const COMMITTEES = ["AIPPM", "CCC", "DISEC", "ECOSOC", "UNHRC", "UNSC", "IPJ", "IPP"];

// ── Committee guide data ───────────────────────────────────────────────────────

const COMMITTEE_GUIDE = [
  {
    abbr: "AIPPM",
    name: "All India Political Parties Meet",
    description:
      "A simulation of India's parliamentary framework where participants represent diverse political parties and engage in policy debate, coalition negotiations, and domestic legislative processes.",
    agenda:
      "Examining the Regulation of Artificial Intelligence and Emerging Technologies in India: Legislative Frameworks and Ethical Governance",
  },
  {
    abbr: "CCC",
    name: "Central Crisis Committee",
    description:
      "A high-intensity crisis simulation requiring delegates to respond to rapidly evolving geopolitical, security, and humanitarian crises with decisive action, diplomatic coordination, and strategic communication.",
    agenda:
      "Responding to a Multi-Domain Hybrid Warfare Scenario: Cybersecurity Breaches, Disinformation Campaigns, and Territorial Sovereignty",
  },
  {
    abbr: "DISEC",
    name: "Disarmament and International Security Committee",
    description:
      "The First Committee of the United Nations General Assembly, responsible for addressing global disarmament challenges, threats to international peace, and the regulation of conventional and non-conventional weapons.",
    agenda:
      "Preventing the Militarisation of Outer Space: Establishing an International Legal Framework for Space Arms Control and Dual-Use Technologies",
  },
  {
    abbr: "ECOSOC",
    name: "Economic and Social Council",
    description:
      "The principal UN body for coordination, policy review, and implementation of the 2030 Agenda for Sustainable Development, addressing economic, social, and environmental challenges facing member states.",
    agenda:
      "Advancing Inclusive Economic Recovery: Bridging the Global Digital Divide and Ensuring Equitable Access to Emerging Technologies in Developing Nations",
  },
  {
    abbr: "UNHRC",
    name: "United Nations Human Rights Council",
    description:
      "The intergovernmental body responsible for strengthening the promotion and protection of human rights globally, addressing situations of human rights violations, and making recommendations to the General Assembly.",
    agenda:
      "Addressing Statelessness and the Fundamental Rights of Refugees in the Context of Climate-Induced Displacement and Forced Migration",
  },
  {
    abbr: "UNSC",
    name: "United Nations Security Council",
    description:
      "The primary UN organ charged with maintaining international peace and security, with authority to establish peacekeeping operations, impose international sanctions, and authorise collective military action.",
    agenda:
      "De-escalation of Emerging Regional Conflicts in the Indo-Pacific: Navigating Sovereignty Disputes, Maritime International Law, and Collective Security Obligations",
  },
  {
    abbr: "IPJ",
    name: "International Press Corps — Journalism",
    description:
      "Delegates serve as accredited journalists covering IntraMUN proceedings, producing written dispatches, investigative reports, op-eds, and diplomatic analysis across committee sessions and negotiations.",
    agenda:
      "The Role of the Free Press in International Diplomacy: Investigative Journalism, Media Ethics, and Responsible Reporting in Crisis Contexts",
  },
  {
    abbr: "IPP",
    name: "International Press Corps — Photography",
    description:
      "Delegates serve as photojournalists capturing the visual narrative of IntraMUN, documenting committee sessions, plenary proceedings, and delegate interactions through professional documentary photography.",
    agenda:
      "Visual Diplomacy and the Ethics of Photojournalism: Documentary Storytelling, Crisis Photography, and the Boundaries of Visual Advocacy",
  },
];

// ── Zod schema ─────────────────────────────────────────────────────────────────

const portReq = (n: number) =>
  z.string().min(1, `Portfolio preference ${n} is required`).max(100);

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  classSection: z.string().min(1, "Class & Section is required").max(50),
  rollNumber: z.string().min(1, "Roll number is required").max(30),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone must be at least 7 digits").max(20),
  munExperience: z.string().min(1, "Previous MUN experience is required").max(2000),
  pref1: z.string().min(1, "Please select your 1st committee preference"),
  pref1p1: portReq(1), pref1p2: portReq(2), pref1p3: portReq(3),
  pref2: z.string().min(1, "Please select your 2nd committee preference"),
  pref2p1: portReq(1), pref2p2: portReq(2), pref2p3: portReq(3),
  pref3: z.string().min(1, "Please select your 3rd committee preference"),
  pref3p1: portReq(1), pref3p2: portReq(2), pref3p3: portReq(3),
});

type FormValues = z.infer<typeof formSchema>;

// ── Style constants ────────────────────────────────────────────────────────────

const inputClass = "bg-black/20 border-white/10 h-12";
const labelClass = "text-xs uppercase tracking-widest text-muted-foreground";

// ── CommitteeSlot sub-component ────────────────────────────────────────────────

function CommitteeSlot({
  form, label, prefName, p1Name, p2Name, p3Name, exclude,
}: {
  form: ReturnType<typeof useForm<FormValues>>;
  label: string;
  prefName: "pref1" | "pref2" | "pref3";
  p1Name: "pref1p1"|"pref2p1"|"pref3p1";
  p2Name: "pref1p2"|"pref2p2"|"pref3p2";
  p3Name: "pref1p3"|"pref2p3"|"pref3p3";
  exclude: string[];
}) {
  const selected = form.watch(prefName);
  return (
    <div
      className="rounded-2xl p-6 space-y-5"
      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      <div className="text-[10px] uppercase tracking-widest text-primary font-medium">{label}</div>

      {/* Committee select */}
      <FormField control={form.control} name={prefName} render={({ field }) => (
        <FormItem>
          <FormLabel className={labelClass}>Committee</FormLabel>
          <Select onValueChange={field.onChange} value={field.value}>
            <FormControl>
              <SelectTrigger className={inputClass}>
                <SelectValue placeholder="Select committee" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {COMMITTEES.filter(c => !exclude.includes(c)).map(c => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )} />

      {/* Portfolio preferences — always shown */}
      <div className="space-y-3">
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium pt-1">
          Portfolio Preferences {selected ? `— ${selected}` : ""}
        </div>
        {[
          { name: p1Name, label: "Portfolio Preference 1", ph: "" },
          { name: p2Name, label: "Portfolio Preference 2", ph: "" },
          { name: p3Name, label: "Portfolio Preference 3", ph: "" },
        ].map(({ name, label: lbl, ph }) => (
          <FormField key={name} control={form.control} name={name as keyof FormValues} render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClass}>{lbl}</FormLabel>
              <FormControl>
                <Input placeholder={ph} className={inputClass} {...field} value={field.value as string} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        ))}
      </div>
    </div>
  );
}

// ── CommitteeGuide accordion ───────────────────────────────────────────────────

function CommitteeGuide() {
  const [guideOpen, setGuideOpen] = React.useState(false);
  const [openIdx, setOpenIdx] = React.useState<number | null>(null);

  return (
    <div className="border-t border-white/10 pt-8">
      {/* Outer toggle */}
      <button
        type="button"
        onClick={() => setGuideOpen(v => !v)}
        className="w-full flex items-center justify-between py-3 text-left group"
      >
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-medium mb-0.5">
            Committee Guide & Agendas
          </div>
          <p className="text-xs text-muted-foreground font-light">
            Expand to view official committee descriptions and agendas.
          </p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 ml-4 ${guideOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {guideOpen && (
          <motion.div
            key="guide"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="space-y-2 pt-4 pb-2">
              {COMMITTEE_GUIDE.map((c, idx) => (
                <div
                  key={c.abbr}
                  className="rounded-xl overflow-hidden"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/[0.025] transition-colors"
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded"
                        style={{ background: "rgba(212,175,55,0.10)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.18)" }}
                      >
                        {c.abbr}
                      </span>
                      <span className="text-sm font-light text-muted-foreground">{c.name}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground/60 transition-transform duration-200 shrink-0 ml-2 ${openIdx === idx ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {openIdx === idx && (
                      <motion.div
                        key="detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-5 pb-5 pt-1 space-y-4 border-t border-white/[0.06]">
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 mt-3">Description</div>
                            <p className="text-sm text-foreground/80 font-light leading-relaxed">{c.description}</p>
                          </div>
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5">Agenda</div>
                            <p className="text-sm font-light leading-relaxed"
                              style={{ color: "rgb(212,175,55)", opacity: 0.9 }}>
                              {c.agenda}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function RegisterIntraMUN() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", classSection: "", rollNumber: "", email: "", phone: "",
      munExperience: "",
      pref1: "", pref1p1: "", pref1p2: "", pref1p3: "",
      pref2: "", pref2p1: "", pref2p2: "", pref2p3: "",
      pref3: "", pref3p1: "", pref3p2: "", pref3p3: "",
    },
  });

  const watchPref1 = form.watch("pref1");
  const watchPref2 = form.watch("pref2");
  const watchPref3 = form.watch("pref3");

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const committeePreferences = [data.pref1, data.pref2, data.pref3].filter(Boolean);
      const portfolioPreferences = [
        { committee: data.pref1, portfolios: [data.pref1p1, data.pref1p2, data.pref1p3] as [string,string,string] },
        { committee: data.pref2, portfolios: [data.pref2p1, data.pref2p2, data.pref2p3] as [string,string,string] },
        { committee: data.pref3, portfolios: [data.pref3p1, data.pref3p2, data.pref3p3] as [string,string,string] },
      ].filter(pp => pp.committee);

      const res = await fetch("/api/register/forum/intramun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          classSection: data.classSection,
          rollNumber: data.rollNumber,
          email: data.email,
          phone: data.phone,
          munExperience: data.munExperience,
          committeePreferences,
          portfolioPreferences,
        }),
      });
      const result = await res.json() as { success?: boolean; id?: string; error?: string };
      if (!res.ok || !result.success) throw new Error(result.error ?? "Submission failed");
      setSubmittedId(result.id ?? null);
      setIsSuccess(true);
      toast({ title: "Registration Successful", description: "Your application has been received." });
    } catch {
      toast({ variant: "destructive", title: "Registration Failed", description: "Please check your details and try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-32">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
          <button
            onClick={() => navigate("/register/forum")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Event Selection
          </button>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-center mb-12"
          >
            <div className="text-xs font-medium tracking-widest text-primary uppercase mb-3">The Forum 2026</div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">IntraMUN 2026</h1>
            <p className="text-muted-foreground font-light">Committee-based Model United Nations conference.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }}>
            <Card className="bg-white/[0.02] border-white/10 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                {isSuccess ? (
                  <div className="text-center py-16 flex flex-col items-center">
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-primary" />
                    </div>
                    <h2 className="text-3xl font-serif mb-4">Application Received</h2>
                    <p className="text-muted-foreground mb-2 max-w-md mx-auto">
                      Your IntraMUN 2026 registration has been submitted. Our team will contact you via email shortly.
                    </p>
                    {submittedId && (
                      <p className="text-xs text-muted-foreground/60 mb-8 font-mono">Reference ID: {submittedId}</p>
                    )}
                    <Button variant="outline" className="border-white/20" onClick={() => { form.reset(); setIsSuccess(false); setSubmittedId(null); }}>
                      Submit Another Application
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">

                      {/* Personal Information */}
                      <div>
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-6">Personal Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Full Name</FormLabel>
                              <FormControl><Input placeholder="J Shrijith" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="classSection" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Class & Section</FormLabel>
                              <FormControl><Input placeholder="1BCOMP A" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="rollNumber" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Register Number</FormLabel>
                              <FormControl><Input placeholder="2412345" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>College Email ID</FormLabel>
                              <FormControl><Input placeholder="name@dpsbangalore.edu.in" type="email" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Phone Number</FormLabel>
                              <FormControl><Input placeholder="+91 9876543210" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>

                        <div className="mt-6">
                          <FormField control={form.control} name="munExperience" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>
                                Previous MUN Experience (If any) <span className="text-destructive">*</span>
                              </FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Example: DPSMUN 2025 - Delegate, XYZMUN 2024 - Chairperson"
                                  className="bg-black/20 border-white/10 min-h-[100px] resize-y"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                      </div>

                      {/* Committee Guide & Agendas accordion */}
                      <CommitteeGuide />

                      {/* Committee Preferences */}
                      <div className="border-t border-white/10 pt-8">
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Committee Preferences</h3>
                        <p className="text-xs text-muted-foreground mb-6">
                          Select your top 3 committee preferences and list 3 portfolio preferences for each.
                        </p>
                        <div className="space-y-4">
                          <CommitteeSlot
                            form={form} label="1st Preference"
                            prefName="pref1" p1Name="pref1p1" p2Name="pref1p2" p3Name="pref1p3"
                            exclude={[watchPref2, watchPref3].filter(Boolean)}
                          />
                          <CommitteeSlot
                            form={form} label="2nd Preference"
                            prefName="pref2" p1Name="pref2p1" p2Name="pref2p2" p3Name="pref2p3"
                            exclude={[watchPref1, watchPref3].filter(Boolean)}
                          />
                          <CommitteeSlot
                            form={form} label="3rd Preference"
                            prefName="pref3" p1Name="pref3p1" p2Name="pref3p2" p3Name="pref3p3"
                            exclude={[watchPref1, watchPref2].filter(Boolean)}
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full h-14 text-lg uppercase tracking-wide mt-2"
                        disabled={isSubmitting}
                      >
                        {isSubmitting
                          ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Submitting…</>
                          : "Submit Application"}
                      </Button>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
