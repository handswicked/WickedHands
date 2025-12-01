import { graphicDesigns } from "@/lib/data";
import Image from "next/image";
import { Card } from "../ui/card";

export function GraphicDesign() {
  return (
    <section className="pb-20 md:pb-32 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-400 text-transparent bg-clip-text">Graphic Design</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Flyers, posters, branding, and social media assets.
          </p>
        </div>

        <div className="mt-20 relative">
          <div className="absolute top-0 left-0 right-0 h-2 bg-border rounded-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 pt-8">
            {graphicDesigns.map((design, index) => (
              <div key={index} className="relative flex flex-col items-center group">
                 <div className="absolute -top-6 w-1 h-8 bg-border z-10"></div>
                 <div className="absolute -top-8 w-6 h-6 rounded-full bg-primary ring-4 ring-background shadow-md z-20"></div>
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
          </div>
        </div>
      </div>
    </section>
  );
}
