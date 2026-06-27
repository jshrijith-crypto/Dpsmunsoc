import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const FORMATS = [
  { value: "devils-advocate", label: "Devil's Advocate: The Heretic's Defense (1V1)" },
  { value: "ethical-gauntlet", label: "Ethical Gauntlet (2V2)" },
  { value: "both", label: "Both" },
];

const PersonSchema = z.object({
  name: z.string().min(2, "Name required").max(100),
  classSection: z.string().min(1, "Class & Section required").max(50),
  rollNumber: z.string().min(1, "Roll number required").max(30),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Phone required").max(20),
});

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  classSection: z.string().min(1, "Class & Section is required").max(50),
  rollNumber: z.string().min(1, "Roll number is required").max(30),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone must be at least 7 digits").max(20),
  synthesisFormat: z.enum(["devils-advocate", "ethical-gauntlet", "both"], {
    required_error: "Please select a format",
  }),
  teammate: PersonSchema.optional(),
});

type FormValues = z.infer<typeof formSchema>;

const inputClass = "bg-black/20 border-white/10 h-12";
const labelClass = "text-xs uppercase tracking-widest text-muted-foreground";

function PersonFields({ prefix, title }: { prefix: string; title: string }) {
  return null;
}

export default function RegisterSynthesis() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", classSection: "", rollNumber: "", email: "", phone: "",
      synthesisFormat: undefined,
      teammate: undefined,
    },
  });

  const selectedFormat = form.watch("synthesisFormat");
  const needsTeammate = selectedFormat === "ethical-gauntlet" || selectedFormat === "both";

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const body: Record<string, unknown> = {
        name: data.name,
        classSection: data.classSection,
        rollNumber: data.rollNumber,
        email: data.email,
        phone: data.phone,
        synthesisFormat: data.synthesisFormat,
      };
      if (needsTeammate && data.teammate) {
        body["teammate"] = data.teammate;
      }
      const res = await fetch("/api/register/forum/synthesis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Synthesis 2026</h1>
            <p className="text-muted-foreground font-light">Debate and Ethics Competition.</p>
          </motion.div>

          {/* Event formats info */}
          <motion.div initial={{ y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="grid md:grid-cols-2 gap-5 mb-10">
            {/* Devil's Advocate */}
            <div
              className="rounded-2xl p-7 flex flex-col gap-3"
              style={{
                background: "rgba(0,0,0,0.22)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                border: "1px solid rgba(212,175,55,0.20)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.20), 0 0 0 1px rgba(212,175,55,0.04)",
              }}
            >
              <div className="flex items-center gap-3 mb-1">
                <div className="w-1 h-8 rounded-full" style={{ background: "rgb(212,175,55)", opacity: 0.7 }} />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-primary/70 font-medium mb-0.5">Individual Event</div>
                  <h2 className="font-serif font-bold text-lg leading-tight">Devil's Advocate: The Heretic's Defense (1V1)</h2>
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                An individual debate event where participants must defend assigned ideologies and controversial positions irrespective of personal beliefs. Through unpredictable twists and high-pressure challenges, it tests adaptability, composure, and persuasive thinking.
              </p>
            </div>

            {/* Ethical Gauntlet */}
            <div
              className="rounded-2xl p-7 flex flex-col gap-3"
              style={{
                background: "rgba(0,0,0,0.22)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                border: "1px solid rgba(212,175,55,0.20)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.20), 0 0 0 1px rgba(212,175,55,0.04)",
              }}
            >
              <div className="flex items-center gap-3 mb-1">
                <div className="w-1 h-8 rounded-full" style={{ background: "rgb(212,175,55)", opacity: 0.7 }} />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-primary/70 font-medium mb-0.5">2v2 Team Event</div>
                  <h2 className="font-serif font-bold text-lg leading-tight">Ethical Gauntlet (2V2)</h2>
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                A 2v2 debate competition that takes teams through real-world issues, ethical dilemmas, and policy-focused debates. The event evaluates teamwork, analytical depth, strategic reasoning, and evidence-based argumentation under pressure.
              </p>
            </div>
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
                      Your Synthesis 2026 registration has been submitted. Our team will contact you via email shortly.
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
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      <div>
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-6">Personal Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem><FormLabel className={labelClass}>Full Name</FormLabel>
                              <FormControl><Input placeholder="J Shrijith" className={inputClass} {...field} /></FormControl>
                              <FormMessage /></FormItem>
                          )} />
                          <FormField control={form.control} name="classSection" render={({ field }) => (
                            <FormItem><FormLabel className={labelClass}>Class & Section</FormLabel>
                              <FormControl><Input placeholder="1BCOMP A" className={inputClass} {...field} /></FormControl>
                              <FormMessage /></FormItem>
                          )} />
                          <FormField control={form.control} name="rollNumber" render={({ field }) => (
                            <FormItem><FormLabel className={labelClass}>Register Number</FormLabel>
                              <FormControl><Input placeholder="2412467" className={inputClass} {...field} /></FormControl>
                              <FormMessage /></FormItem>
                          )} />
                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel className={labelClass}>College Email ID</FormLabel>
                              <FormControl><Input placeholder="name@dpsbangalore.edu.in" type="email" className={inputClass} {...field} /></FormControl>
                              <FormMessage /></FormItem>
                          )} />
                          <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem><FormLabel className={labelClass}>Phone Number</FormLabel>
                              <FormControl><Input placeholder="+91 9876543210" className={inputClass} {...field} /></FormControl>
                              <FormMessage /></FormItem>
                          )} />
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-8">
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-6">Format Selection</h3>
                        <FormField control={form.control} name="synthesisFormat" render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelClass}>Select Format</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className={inputClass}>
                                  <SelectValue placeholder="Choose your format" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {FORMATS.map(f => (
                                  <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>

                      {needsTeammate && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4 }}
                          className="border-t border-white/10 pt-8"
                        >
                          <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Teammate Information</h3>
                          <p className="text-xs text-muted-foreground mb-6">Required for Ethical Gauntlet and Both formats.</p>
                          <div className="grid md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="teammate.name" render={({ field }) => (
                              <FormItem><FormLabel className={labelClass}>Full Name</FormLabel>
                                <FormControl><Input placeholder="J Shrijith" className={inputClass} {...field} /></FormControl>
                                <FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="teammate.classSection" render={({ field }) => (
                              <FormItem><FormLabel className={labelClass}>Class & Section</FormLabel>
                                <FormControl><Input placeholder="1BCOMP A" className={inputClass} {...field} /></FormControl>
                                <FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="teammate.rollNumber" render={({ field }) => (
                              <FormItem><FormLabel className={labelClass}>Register Number</FormLabel>
                                <FormControl><Input placeholder="2412467" className={inputClass} {...field} /></FormControl>
                                <FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="teammate.email" render={({ field }) => (
                              <FormItem><FormLabel className={labelClass}>College Email ID</FormLabel>
                                <FormControl><Input placeholder="teammate@dpsbangalore.edu.in" type="email" className={inputClass} {...field} /></FormControl>
                                <FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="teammate.phone" render={({ field }) => (
                              <FormItem><FormLabel className={labelClass}>Phone Number</FormLabel>
                                <FormControl><Input placeholder="+91 9876543211" className={inputClass} {...field} /></FormControl>
                                <FormMessage /></FormItem>
                            )} />
                          </div>
                        </motion.div>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full h-14 text-lg uppercase tracking-wide mt-4"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Submitting…</> : "Submit Application"}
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
