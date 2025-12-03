
"use client";

import { services } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Services() {
  const [glowingIndex, setGlowingIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = setInterval(() => {
            setGlowingIndex((prevIndex) => (prevIndex + 1) % services.length);
          }, 2000);
        } else {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setGlowingIndex(0); // Reset when out of view
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the section is visible
      }
    );

    const currentSectionRef = sectionRef.current;
    if (currentSectionRef) {
      observer.observe(currentSectionRef);
    }

    return () => {
      if (currentSectionRef) {
        observer.unobserve(currentSectionRef);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <section id="services" className="py-20 md:py-32" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">My Expertise</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            I offer a versatile range of design services to transform your vision into a stunning reality.
          </p>
        </div>
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className={cn(
                "group text-center p-6 bg-white/30 backdrop-blur-xl border-none shadow-strong-outset-heavy hover:-translate-y-2 transition-all duration-500",
                index === glowingIndex ? "shadow-glow-primary-edge" : "hover:shadow-glow-primary-edge"
              )}
            >
              <CardHeader className="items-center">
                <div className="h-20 w-20 rounded-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-white shadow-strong-inset-heavy">
                  <service.icon className="w-10 h-10 text-pink-500 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <CardTitle className="mt-6 text-xl text-blue-950">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
