"use client";

import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Hero() {

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-transparent z-10" />
      
      <div className="container mx-auto grid items-center gap-8 z-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-blue-950 from-30% to-pink-500">
            Design with Wicked Hands
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-blue-950/80">
            A passionate UI/UX and Graphic Designer crafting elegant, intuitive, and unforgettable digital experiences.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6 rounded-full bg-blue-950 text-white shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
              <a href="#contact">Hire Me</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-transparent border-blue-950/50 text-blue-950 shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
              <a href="#work">View Work</a>
            </Button>
          </div>
        </div>
      </div>
        
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-pink-500/10 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-900/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
    </section>
  );
}
