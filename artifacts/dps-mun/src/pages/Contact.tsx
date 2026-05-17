import React from "react";
import { motion } from "framer-motion";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { useSubmitContact } from "@workspace/api-client-react";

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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Mail, MapPin, Instagram, Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

type FormValues = z.infer<typeof formSchema>;

const faqs = [
  {
    q: "Who can join the DPS MUN Society?",
    a: "Membership is primarily open to students of the Department of Professional Studies, CHRIST University. However, our flagship events are open to students from all departments and universities."
  },
  {
    q: "Do I need prior MUN experience to participate?",
    a: "Not at all. We welcome beginners and provide training sessions, background guides, and mentorship to help you prepare for your first conference."
  },
  {
    q: "How are allocations decided?",
    a: "Allocations are based on your experience level, preferences submitted during registration, and past performance (if applicable). Our Secretariat ensures balanced and competitive committees."
  },
  {
    q: "Is there a delegate fee?",
    a: "Yes, nominal delegate fees are applicable for major conferences to cover logistics, materials, and hospitality. Fee details are published alongside event announcements."
  }
];

export default function Contact() {
  const { toast } = useToast();
  const submitMutation = useSubmitContact();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: FormValues) {
    submitMutation.mutate({ data }, {
      onSuccess: () => {
        form.reset();
        toast({
          title: "Message Sent",
          description: "Thank you for reaching out. We will get back to you shortly.",
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Failed to send",
          description: error.error || "Please try again later.",
        });
      }
    });
  }

  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Get in Touch</div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Contact Us</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              Have a question about our events or society? Drop us a line.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-12 gap-12 lg:gap-24 max-w-6xl mx-auto mb-32">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-5 space-y-10"
          >
            <div>
              <h3 className="text-2xl font-serif mb-6">Direct Channels</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="text-muted-foreground font-light mt-1">Department of Professional Studies<br/>CHRIST (Deemed to be University)<br/>Hosur Road, Bengaluru 560029</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a href="mailto:futuremun.dps@fest.christuniversity.in" className="text-muted-foreground hover:text-primary transition-colors font-light mt-1 block">futuremun.dps@fest.christuniversity.in</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Instagram</p>
                    <a href="https://www.instagram.com/dps.munsoc" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-light mt-1 block">@dps.munsoc</a>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-7"
          >
            <Card className="bg-white/[0.02] border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" className="bg-black/20 border-white/10 h-12" {...field} />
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
                          <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your@email.com" type="email" className="bg-black/20 border-white/10 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="How can we help?" className="bg-black/20 border-white/10 min-h-[150px] resize-none" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full h-12 uppercase tracking-wide font-medium"
                      disabled={submitMutation.isPending}
                    >
                      {submitMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>

        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-white/10">
                <AccordionTrigger className="text-left font-serif text-lg hover:text-primary transition-colors py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-light leading-relaxed pb-6 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </div>
  );
}
