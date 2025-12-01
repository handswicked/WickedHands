import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Logo } from "../Logo";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="hidden md:flex items-center justify-between px-8 py-4 sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <Logo />
      <nav className="flex items-center gap-2 rounded-full p-1 bg-secondary/50 shadow-neumorphic-inset">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-primary/20 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Button asChild className="shadow-neumorphic-outset hover:shadow-glow-accent active:shadow-neumorphic-inset transition-all duration-300">
        <a href="#contact">Hire Me</a>
      </Button>
    </header>
  );
}
