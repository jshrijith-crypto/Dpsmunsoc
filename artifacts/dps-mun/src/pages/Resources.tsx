import React from "react";
import { motion } from "framer-motion";
import { FileText, Download, File, Archive } from "lucide-react";
import PageBackdrop from "@/components/layout/PageBackdrop";

function Book(props: React.SVGProps<SVGSVGElement>) {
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

type ResourceFile = {
  name: string;
  size: string;
  href: string;
};

const categories: { title: string; icon: React.ElementType; files: ResourceFile[] }[] = [
  {
    title: "Brochures",
    icon: FileText,
    files: [
      { name: "The Forum Brochure", size: "PDF", href: "/forum-brochure.pdf" },
    ],
  },
  {
    title: "Background Guides",
    icon: Book,
    files: [
      { name: "AIPPM Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1BODetDzqZTQXH4Guv9NJFAjjrxE5SR6r/preview" },
      { name: "DISEC Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1pWycEDJtk7p0V6ErnueyjHk1dq3qbhww/preview" },
      { name: "IPP Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1euiEhlfJzhI-tEL3sn_gDG5c48kg0IWy/preview" },
      { name: "UNHRC Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1quwn5JQnXD_dc1TLi-CYt5aDHXiZTJ6v/preview" },
      { name: "UNSC Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1WQ7WWjIPJjeWHhPNSJ-SWb0xlki4AS1W/preview" },
      { name: "CCC Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1k5PpdVviBeJPrvtDv7Gvp08EVpN_OCgi/preview" },
      { name: "ECOSOC Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1FPl66bWS4RXDmbPsnAkLZNngtDcvjxV_/preview" },
      { name: "IPC Background Guide", size: "PDF", href: "https://drive.google.com/file/d/1fEAg9i7H4Ox5ads5BM5oSKFBw0ZCucle/preview" },
    ],
  },
  {
    title: "Rulebooks",
    icon: Archive,
    files: [
      { name: "IntraMUN Rulebook", size: "PDF", href: "/intramun-rulebook.pdf" },
      { name: "PolicyX Rulebook", size: "PDF", href: "/policyX-rulebook.pdf" },
      { name: "Synthesis Rulebook", size: "PDF", href: "/synthesis-rulebook.pdf" },
    ],
  },
];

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
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{file.size}</span>
                      </div>
                    </div>
                    <a
                      href={file.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 group-hover:border-primary/50 transition-colors rounded-md px-4 py-2 text-sm font-medium text-foreground"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </a>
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
