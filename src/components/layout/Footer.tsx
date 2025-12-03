import { Logo } from "../Logo";
import { socialLinks } from "@/lib/data";
import Link from "next/link";
import { Button } from "../ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary/30 mt-20 border-t border-black/10">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <Logo />
          <p className="mt-2 text-sm text-muted-foreground">
            © {new Date().getFullYear()} Wicked Hands. All Rights Reserved.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <Button key={link.name} variant="ghost" size="icon" asChild className="rounded-full h-12 w-12 text-blue-950 shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
              <a href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer">
                <link.icon className="h-5 w-5" />
              </a>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
