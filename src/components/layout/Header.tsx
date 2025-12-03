import { navLinks } from "@/lib/data";
import Link from "next/link";
import { Logo } from "../Logo";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="hidden md:flex items-center justify-between px-8 py-4 sticky top-0 z-50 bg-white/30 backdrop-blur-xl border-b border-black/10">
      <Logo />
      <nav className="flex items-center gap-1 rounded-full p-1 bg-black/5 border border-black/10 shadow-strong-inset">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-primary-foreground hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-400 transition-all duration-300"
          >
            {link.label}
          </Link>
        ))}
         <Link
            href="/resume"
            target="_blank"
            className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-primary-foreground hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-400 transition-all duration-300"
          >
            Resume
          </Link>
      </nav>
      <Button asChild className="bg-blue-950 text-white shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
        <a href="#contact">Hire Me</a>
      </Button>
    </header>
  );
}
