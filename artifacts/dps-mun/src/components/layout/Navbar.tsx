import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@assets/logo_(3)_1781348283059.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/achievements", label: "Achievements" },
  { href: "/resources", label: "Resources" },
  { href: "/articles", label: "Articles" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group -ml-3">
          <img
            src={logo}
            alt="DPS MUN Society"
            className="h-11 md:h-13 w-auto object-contain transition-transform group-hover:scale-105 select-none"
            draggable={false}
          />
          <div className="flex flex-col">
            <span className="font-serif font-semibold tracking-wide text-lg leading-tight uppercase">
              DPS MUN
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest leading-none">
              Society
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary ${
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="h-6 w-px bg-white/10"></div>
          <Link href="/register">
            <Button variant="default" className="uppercase tracking-wide font-semibold">
              Register Now
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b border-white/10 py-6 px-4 flex flex-col gap-4 shadow-2xl">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-serif tracking-wide transition-colors ${
                location === link.href ? "text-primary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/register" onClick={() => setIsOpen(false)}>
            <Button className="w-full mt-4 uppercase tracking-wide font-semibold">
              Register Now
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
