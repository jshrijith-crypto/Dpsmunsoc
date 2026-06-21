import React from "react";
import { Link } from "wouter";
import { Instagram, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 inline-flex">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-serif font-bold text-lg">
                D
              </div>
              <span className="font-serif font-semibold tracking-wide text-xl uppercase">
                DPS MUN Society
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Fostering diplomacy, debate, leadership, and critical thinking.
              The official Model United Nations and Debate society of the Department of Professional Studies, CHRIST (Deemed to be University).
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-foreground font-medium uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/events" className="text-muted-foreground hover:text-primary transition-colors">Events</Link></li>
              <li><Link href="/achievements" className="text-muted-foreground hover:text-primary transition-colors">Achievements</Link></li>
              <li><Link href="/resources" className="text-muted-foreground hover:text-primary transition-colors">Resources</Link></li>
              <li><Link href="/articles" className="text-muted-foreground hover:text-primary transition-colors">Articles</Link></li>
              <li><Link href="/team" className="text-muted-foreground hover:text-primary transition-colors">Team</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-foreground font-medium uppercase tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin size={18} className="shrink-0 text-primary mt-1" />
                <span>Department of Professional Studies<br/>CHRIST (Deemed to be University)<br/>Bangalore</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="shrink-0 text-primary" />
                <a href="mailto:futuremun.dps@fest.christuniversity.in" className="hover:text-primary transition-colors">futuremun.dps@fest.christuniversity.in</a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Instagram size={18} className="shrink-0 text-primary" />
                <a href="https://www.instagram.com/dps.munsoc" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">@dps.munsoc</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} DPS MUN Society. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-white transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
