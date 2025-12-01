import { graphicDesigns } from "@/lib/data";
import Image from "next/image";
import { Card } from "../ui/card";

export function GraphicDesign() {
  return (
    <section className="pb-20 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-amber-400 text-transparent bg-clip-text">Graphic Design</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Flyers, posters, branding, and social media assets.
          </p>
        </div>

        <div className="mt-20 relative">
          <div className="absolute top-8 left-0 w-full h-px bg-border" />
          <div className="horizontal-scroll-container">
            <div className="w-16 flex-shrink-0"></div> {/* Spacer */}
            {graphicDesigns.map((design, index) => (
              <div key={index} className="hanger-item w-80">
                 <div className="hanger-top"></div>
                 <div className="hanger-dot"></div>
                 <Card className="overflow-hidden shadow-neumorphic-outset group-hover:-translate-y-2 group-hover:shadow-glow-accent transition-all duration-300 w-full">
                    <Image
                      src={design.image.imageUrl}
                      alt={design.image.description}
                      width={500}
                      height={700}
                      className="object-cover w-full h-full aspect-[5/7] group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={design.image.imageHint}
                    />
                  </Card>
              </div>
            ))}
            <div className="w-16 flex-shrink-0"></div> {/* Spacer */}
          </div>
        </div>
      </div>
    </section>
  );
}
