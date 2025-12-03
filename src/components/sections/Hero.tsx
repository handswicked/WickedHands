"use client";

import { Button } from "../ui/button";

export function Hero() {

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center text-center px-4 overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-blue-950 from-30% via-pink-500 to-orange-400">
          Design with Wicked Hands
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-blue-950/80">
          A passionate UI/UX and Graphic Designer crafting elegant, intuitive, and unforgettable digital experiences that blend artistry with technology.
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8 py-6 rounded-full bg-blue-950 text-white shadow-strong-outset-heavy hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
            <a href="#contact">Hire Me</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-transparent border-blue-950/50 text-blue-950 shadow-strong-outset-heavy hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
            <a href="/resume" target="_blank">View Resume</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
