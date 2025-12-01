"use client";

import { Button } from "../ui/button";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Hero() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section id="home" className="relative h-[90vh] min-h-[700px] flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-transparent z-10" />
      
      <div className="container mx-auto grid md:grid-cols-2 items-center gap-8 z-20">
        <div 
          className="relative w-full max-w-md h-96 mx-auto md:mx-0 order-2 md:order-1 cursor-pointer flex items-end justify-center overflow-hidden"
          onClick={() => setZoomed(!zoomed)}
        >
          <div className="relative group w-[400px] h-[600px]">
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition duration-1000 animate-pulse"></div>
            <div className="absolute inset-x-5 bottom-5 h-2/3 bg-gradient-to-r from-primary to-accent rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse delay-200"></div>
            <Image
              src="https://res.cloudinary.com/dgllf39gx/image/upload/v1764575974/slazzer-preview-heo7q_fevjja.png"
              alt="Designer"
              width={400}
              height={600}
              className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2 object-contain transition-transform duration-300 ease-in-out",
                zoomed ? "scale-110" : "scale-100"
              )}
              priority
            />
          </div>
        </div>

        <div className="text-center md:text-left order-1 md:order-2">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-primary from-30% to-accent">
            Design with Wicked Hands
          </h1>
          <p className="mt-6 max-w-2xl mx-auto md:mx-0 text-lg md:text-xl text-foreground/80">
            A passionate UI/UX and Graphic Designer crafting elegant, intuitive, and unforgettable digital experiences.
          </p>
          <div className="mt-10 flex gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="text-lg px-8 py-6 rounded-full shadow-neumorphic-outset hover:shadow-glow-accent active:shadow-neumorphic-inset transition-all duration-300">
              <a href="#contact">Hire Me</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-transparent border-primary text-primary shadow-neumorphic-outset hover:shadow-glow-accent active:shadow-neumorphic-inset transition-all duration-300">
              <a href="#work">View Work</a>
            </Button>
          </div>
        </div>
      </div>
        
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/20 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
    </section>
  );
}
    