import React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { useSubmitRegistration } from "@workspace/api-client-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone must be at least 7 characters").max(20),
  college: z.string().min(1, "College is required").max(200),
  event: z.enum(["intramun-2026", "synthesis-2026", "policy-x", "future-mun"]),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
});

type FormValues = z.infer<typeof formSchema>;

export default function Register() {
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);

  const queryParams = new URLSearchParams(window.location.search);
  const defaultEvent = queryParams.get("event") ?? "intramun-2026";

  const submitMutation = useSubmitRegistration();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      college: "",
      event: (["intramun-2026", "synthesis-2026", "policy-x", "future-mun"] as const).includes(
        defaultEvent as any
      )
        ? (defaultEvent as FormValues["event"])
        : "intramun-2026",
      experienceLevel: "beginner",
    },
  });

  function onSubmit(data: FormValues) {
    submitMutation.mutate(
      { data },
      {
        onSuccess: (result) => {
          setSubmittedId(result.id);
          setIsSuccess(true);
          toast({
            title: "Registration Successful",
            description: "Your application has been received.",
          });
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Registration Failed",
            description: "Please check your details and try again.",
          });
        },
      }
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
              Delegate Application
            </h1>
            <p className="text-xl text-muted-foreground font-light">
              Secure your seat in the chamber. Complete the form below to register for upcoming events.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white/[0.02] border-white/10 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                {isSuccess ? (
                  <div className="text-center py-16 flex flex-col items-center">
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-primary" />
                    </div>
                    <h2 className="text-3xl font-serif mb-4">Application Received</h2>
                    <p className="text-muted-foreground mb-2 max-w-md mx-auto">
                      Your registration has been successfully submitted. Our team will review your application and contact you via email shortly.
                    </p>
                    {submittedId && (
                      <p className="text-xs text-muted-foreground/60 mb-8 font-mono">
                        Reference ID: {submittedId}
                      </p>
                    )}
                    <Button
                      onClick={() => {
                        form.reset();
                        setIsSuccess(false);
                        setSubmittedId(null);
                      }}
                      variant="outline"
                      className="border-white/20"
                    >
                      Submit Another Application
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                                Full Name
                              </FormLabel>
                              <FormControl>
                                <Input
                                  data-testid="input-name"
                                  placeholder="John Doe"
                                  className="bg-black/20 border-white/10 h-12"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                                Email Address
                              </FormLabel>
                              <FormControl>
                                <Input
                                  data-testid="input-email"
                                  placeholder="john@example.com"
                                  type="email"
                                  className="bg-black/20 border-white/10 h-12"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                                Phone Number
                              </FormLabel>
                              <FormControl>
                                <Input
                                  data-testid="input-phone"
                                  placeholder="+91 9876543210"
                                  className="bg-black/20 border-white/10 h-12"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="college"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                                Institution / College
                              </FormLabel>
                              <FormControl>
                                <Input
                                  data-testid="input-college"
                                  placeholder="CHRIST University"
                                  className="bg-black/20 border-white/10 h-12"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="border-t border-white/10 pt-8 grid md:grid-cols-2 gap-8">
                        <FormField
                          control={form.control}
                          name="event"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                                Select Event
                              </FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger
                                    data-testid="select-event"
                                    className="bg-black/20 border-white/10 h-12"
                                  >
                                    <SelectValue placeholder="Select an event" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="intramun-2026">IntraMUN 2026</SelectItem>
                                  <SelectItem value="synthesis-2026">Synthesis 2026</SelectItem>
                                  <SelectItem value="policy-x">Policy X</SelectItem>
                                  <SelectItem value="future-mun">Future MUN</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="experienceLevel"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">
                                MUN Experience
                              </FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger
                                    data-testid="select-experience"
                                    className="bg-black/20 border-white/10 h-12"
                                  >
                                    <SelectValue placeholder="Select level" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="beginner">Beginner (0–2 MUNs)</SelectItem>
                                  <SelectItem value="intermediate">Intermediate (3–5 MUNs)</SelectItem>
                                  <SelectItem value="advanced">Advanced (5+ MUNs)</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button
                        data-testid="button-submit"
                        type="submit"
                        size="lg"
                        className="w-full h-14 text-lg uppercase tracking-wide mt-8"
                        disabled={submitMutation.isPending}
                      >
                        {submitMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Application"
                        )}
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
