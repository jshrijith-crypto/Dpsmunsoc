import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, CheckCircle2, Loader2, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const COMMITTEES = ["AIPPM", "CCC", "DISEC", "ECOSOC", "UNHRC", "UNSC", "IPJ", "IPP"];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  classSection: z.string().min(1, "Class & Section is required").max(50),
  rollNumber: z.string().min(1, "Roll number is required").max(30),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone must be at least 7 digits").max(20),
  pref1: z.string().min(1, "Please select your 1st preference"),
  pref2: z.string().min(1, "Please select your 2nd preference"),
  pref3: z.string().min(1, "Please select your 3rd preference"),
});

type FormValues = z.infer<typeof formSchema>;

const inputClass = "bg-black/20 border-white/10 h-12";
const labelClass = "text-xs uppercase tracking-widest text-muted-foreground";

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
      pref1: "", pref2: "", pref3: "",
    },
  });

  const watchPref1 = form.watch("pref1");
  const watchPref2 = form.watch("pref2");

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      const committeePreferences = [data.pref1, data.pref2, data.pref3].filter(Boolean);
      const res = await fetch("/api/register/forum/intramun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          classSection: data.classSection,
          rollNumber: data.rollNumber,
          email: data.email,
          phone: data.phone,
          committeePreferences,
        }),
      });
      const result = await res.json() as { success?: boolean; id?: string; error?: string };
      if (!res.ok || !result.success) {
        throw new Error(result.error ?? "Submission failed");
      }
      setSubmittedId(result.id ?? null);
      setIsSuccess(true);
      toast({ title: "Registration Successful", description: "Your application has been received." });
    } catch (err) {
      toast({ variant: "destructive", title: "Registration Failed", description: "Please check your details and try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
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
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      <div>
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-6">Personal Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Full Name</FormLabel>
                              <FormControl><Input placeholder="Arjun Sharma" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="classSection" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Class & Section</FormLabel>
                              <FormControl><Input placeholder="XII — A" className={inputClass} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="rollNumber" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>Roll Number</FormLabel>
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
                      </div>

                      <div className="border-t border-white/10 pt-8">
                        <h3 className="text-xs uppercase tracking-widest text-primary mb-2">Committee Preferences</h3>
                        <p className="text-xs text-muted-foreground mb-6">Select your top 3 committee preferences in order of priority.</p>
                        <div className="grid md:grid-cols-3 gap-6">
                          <FormField control={form.control} name="pref1" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>1st Preference</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={`${inputClass}`}>
                                    <SelectValue placeholder="Select committee" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {COMMITTEES.filter(c => c !== watchPref2 && c !== form.getValues("pref3")).map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="pref2" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>2nd Preference</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={`${inputClass}`}>
                                    <SelectValue placeholder="Select committee" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {COMMITTEES.filter(c => c !== watchPref1 && c !== form.getValues("pref3")).map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="pref3" render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClass}>3rd Preference</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={`${inputClass}`}>
                                    <SelectValue placeholder="Select committee" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {COMMITTEES.filter(c => c !== watchPref1 && c !== watchPref2).map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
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
