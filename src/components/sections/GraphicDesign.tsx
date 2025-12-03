import { graphicDesigns } from "@/lib/data";
import Image from "next/image";
import { Card } from "../ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";

export function GraphicDesign() {
  return (
    <section className="py-20 md:py-32 bg-pink-500/5 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">Graphic Design</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            Flyers, posters, branding, and social media assets.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto mt-20"
        >
          <CarouselContent className="-ml-8">
            {graphicDesigns.map((design, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-8">
                <div className="p-1">
                  <Card className="overflow-hidden shadow-strong-outset group-hover:-translate-y-2 group-hover:shadow-glow-primary transition-all duration-300 w-full bg-white/30 backdrop-blur-lg border border-black/10">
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
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="shadow-strong-outset active:shadow-strong-inset -left-4 text-blue-950" />
          <CarouselNext className="shadow-strong-outset active:shadow-strong-inset -right-4 text-blue-950" />
        </Carousel>
      </div>
    </section>
  );
}
