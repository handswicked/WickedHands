"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function MobileNav() {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.getElementById(link.href.substring(1)));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
          setActiveSection(section.id);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  if (!isMobile) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-2 rounded-full p-2 bg-white/50 backdrop-blur-lg border border-black/10 shadow-strong-outset nav-glow">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-label={link.label}
              className={cn(
                "h-12 w-12 flex items-center justify-center rounded-full transition-all duration-300",
                isActive ? "bg-primary text-primary-foreground shadow-strong-inset" : "text-blue-950/60 hover:bg-primary/20"
              )}
            >
              <link.icon className="h-6 w-6" />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
