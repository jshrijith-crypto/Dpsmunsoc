import React from "react";
import { motion } from "framer-motion";
import { File, ExternalLink } from "lucide-react";
import PageBackdrop from "@/components/layout/PageBackdrop";

const articles = [
  {
    title: "Votes or Voices? The Hidden Crisis in Bengal Elections",
    author: "Shreyan Low",
    description:
      "An analytical examination of the Special Intensive Revision of electoral rolls in West Bengal ahead of the 2026 Legislative Assembly Election — its legal challenges, systemic discrepancies, and democratic implications.",
    href: "/bengal-election-2026.pdf",
    filename: "Bengal-Election-2026.pdf",
  },
  {
    title: "Tamil Nadu's Legislative Assembly Election 2026: High Stake Battle for the State's Future",
    author: "Lionna Sharley",
    description:
      "A comprehensive overview of Tamil Nadu's 2026 Assembly elections — examining the DMK–AIADMK contest, the emergence of TVK, coalition dynamics, and what the results could mean for the state's political future.",
    href: "/tamil-nadu-election-2026.pdf",
    filename: "Tamil-Nadu-Election-2026.pdf",
  },
  {
    title: "NEET 2026: A Systemic Negligence That Failed Over 2 Million Medical Aspirants",
    author: "Lionna Sharley",
    description:
      "An examination of the NEET UG 2026 paper leak scandal — tracing the systemic failures, the CBI probe, the emotional toll on over 2.28 million aspirants, and the urgent case for overhauling India's examination infrastructure.",
    href: "/neet-2026-article.pdf",
    filename: "NEET-2026-Article.pdf",
  },
];

export default function Articles() {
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
            <div className="text-sm font-medium tracking-widest text-primary uppercase mb-4">The Journal</div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Articles</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              Curated analysis, perspectives, and research exploring diplomacy, international relations, policy, and global discourse.
            </p>
          </motion.div>
        </div>

        {/* Article Cards */}
        <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                <File className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-serif">Published Articles</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {articles.map((article, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group p-6 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <File className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <span className="text-xs text-primary/70 uppercase tracking-wider font-medium">
                        By {article.author}
                      </span>
                      <p className="text-sm text-muted-foreground font-light leading-relaxed mt-3">
                        {article.description}
                      </p>
                      <span className="inline-block mt-3 text-xs text-muted-foreground uppercase tracking-wider">PDF</span>
                    </div>
                  </div>
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 group-hover:border-primary/50 transition-colors rounded-md px-4 py-2 text-sm font-medium text-foreground"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Read Article
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
