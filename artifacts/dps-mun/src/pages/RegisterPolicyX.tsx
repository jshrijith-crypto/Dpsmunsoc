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

const INSTITUTIONS = ["DRDO", "NHRC", "Supreme Court of India", "RBI"];

const PersonSchema = z.object({
  name: z.string().min(2, "Name required").max(100),
  classSection: z.string().min(1, "Class & Section required").max(50),
  rollNumber: z.string().min(1, "Roll number required").max(30),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Phone required").max(20),
});

const formSchema = z.object({
  participant1: PersonSchema,
  participant2: PersonSchema,
  institutionPreference1: z.string().min(1, "Please select Institution Preference 1"),
  institutionPreference2: z.string().min(1, "Please select Institution Preference 2"),
});

type FormValues = z.infer<typeof formSchema>;

const inputClass = "bg-black/20 border-white/10 h-12";
const labelClass = "text-xs uppercase tracking-widest text-muted-foreground";

function ParticipantSection({
  prefix,
  title,
  form,
}: {
  prefix: "participant1" | "participant2";
  title: string;
  form: ReturnType<typeof useForm<FormValues>>;
}) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-widest text-primary mb-6">{title}</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <FormField control={form.control} name={`${prefix}.name`} render={({ field }) => (
          <FormItem><FormLabel className={labelClass}>Full Name</FormLabel>
            <FormControl><Input placeholder="J Shrijith" className={inputClass} {...field} /></FormControl>
            <FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name={`${prefix}.classSection`} render={({ field }) => (
          <FormItem><FormLabel className={labelClass}>Class & Section</FormLabel>
            <FormControl><Input placeholder="1BCOMP A" className={inputClass} {...field} /></FormControl>
            <FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name={`${prefix}.rollNumber`} render={({ field }) => (
          <FormItem><FormLabel className={labelClass}>Register Number</FormLabel>
            <FormControl><Input placeholder="2412345" className={inputClass} {...field} /></FormControl>
            <FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name={`${prefix}.email`} render={({ field }) => (
          <FormItem><FormLabel className={labelClass}>College Email ID</FormLabel>
            <FormControl><Input placeholder="name@dpsbangalore.edu.in" type="email" className={inputClass} {...field} /></FormControl>
            <FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name={`${prefix}.phone`} render={({ field }) => (
          <FormItem><FormLabel className={labelClass}>Phone Number</FormLabel>
            <FormControl><Input placeholder="+91 9876543210" className={inputClass} {...field} /></FormControl>
            <FormMessage /></FormItem>
        )} />
      </div>
    </div>
  );
}

export default function RegisterPolicyX() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      participant1: { name: "", classSection: "", rollNumber: "", email: "", phone: "" },
      participant2: { name: "", classSection: "", rollNumber: "", email: "", phone: "" },
      institutionPreference1: "",
      institutionPreference2: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/register/forum/policyx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Policy X 2026</h1>
            <p className="text-muted-foreground font-light">Public Policy and Institutional Simulation — duo registration.</p>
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
                      Your Policy X 2026 registration has been submitted. Our team will contact you via email shortly.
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
                      <ParticipantSection prefix="participant1" title="Participant 1" form={form} />

                      <div className="border-t border-white/10 pt-8">
                        <ParticipantSection prefix="participant2" title="Participant 2" form={form} />
                      </div>

                      <div className="border-t border-white/10 pt-8">
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-6">Institution Preferences</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="institutionPreference1" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Institution Preference 1</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={inputClass}>
                                    <SelectValue placeholder="Choose institution" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {INSTITUTIONS.map(i => (
                                    <SelectItem key={i} value={i}>{i}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="institutionPreference2" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Institution Preference 2</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={inputClass}>
                                    <SelectValue placeholder="Choose institution" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {INSTITUTIONS.map(i => (
                                    <SelectItem key={i} value={i}>{i}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full h-14 text-lg uppercase tracking-wide"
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
