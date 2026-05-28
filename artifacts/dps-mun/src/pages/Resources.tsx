import React from "react";
import { motion } from "framer-motion";
import { FileText, Download, File, Archive, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/layout/PageBackdrop";

const categories = [
  {
    title: "Brochures",
    icon: FileText,
    files: [
      { name: "IntraMUN 2026 Official Brochure", size: "2.4 MB" },
      { name: "Synthesis 2026 Overview", size: "1.1 MB" },
      { name: "Policy X Guidebook", size: "3.2 MB" },
    ]
  },
  {
    title: "Background Guides",
    icon: Book,
    files: [
      { name: "UNSC: Nuclear Non-Proliferation", size: "5.6 MB" },
      { name: "UNHRC: Refugee Rights Framework", size: "4.2 MB" },
      { name: "AIPPM: Constitutional Reforms", size: "3.8 MB" },
    ]
  },
  {
    title: "Rulebooks",
    icon: Archive,
    files: [
      { name: "INTRA MUN Rulebook", size: "6.9 MB", href: "/intramun-rulebook.pdf", download: "INTRA MUN Rulebook.pdf" },
      { name: "Policy X Rulebook", size: "7.3 MB", href: "/policyX-rulebook.pdf", download: "Policy X Rulebook.pdf" },
      { name: "Synthesis Rulebook", size: "8.9 MB", href: "/synthesis-rulebook.pdf", download: "Synthesis Rulebook.pdf" },
    ]
  }
];

function Book(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

export default function Resources() {
  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm font-medium tracking-widest text-primary uppercase mb-4">The Archive</div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Resources</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              Essential documentation, guides, and rulebooks to prepare you for the chamber.
            </p>
          </motion.div>
        </div>

        {/* Grids */}
        <div className="space-y-16">
          {categories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-serif">{category.title}</h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.files.map((file, i) => (
                  <div key={i} className="group p-6 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex flex-col justify-between">
                    <div className="flex items-start gap-4 mb-6">
                      <File className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                      <div>
                        <h3 className="font-medium text-foreground leading-tight mb-2 group-hover:text-primary transition-colors">{file.name}</h3>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{file.size} • PDF</span>
                      </div>
                    </div>
                    {(file as any).href ? (
                      <a
                        href={(file as any).href}
                        download={(file as any).download}
                        className="w-full inline-flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 group-hover:border-primary/50 transition-colors rounded-md px-4 py-2 text-sm font-medium text-foreground"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </a>
                    ) : (
                      <Button variant="secondary" className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-foreground group-hover:border-primary/50 transition-colors">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
