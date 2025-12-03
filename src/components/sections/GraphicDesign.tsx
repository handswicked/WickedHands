import { graphicDesigns } from "@/lib/data";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";

export function GraphicDesign() {
  return (
    <section className="py-20 md:py-32 bg-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">
            Graphic Design Showcase
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            A glimpse into my world of visual storytelling and brand creation.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-6xl mx-auto mt-16"
        >
          <CarouselContent>
            {graphicDesigns.map((design, index) => (
              <CarouselItem key={index} className="sm:basis-1/2 lg:basis-1/3">
                <div className="p-4 group">
                  <Card className="overflow-hidden shadow-strong-outset-heavy bg-white/30 backdrop-blur-xl border-none group-hover:-translate-y-2 group-hover:shadow-glow-primary-edge transition-all duration-300">
                    <Image
                      src={design.image.imageUrl}
                      alt={design.image.description}
                      width={500}
                      height={700}
                      className="object-cover w-full h-full aspect-[5/7] group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={design.image.imageHint}
                    />
                  </Card>
                  <div className="mt-4 text-center">
                    <h3 className="text-xl font-bold text-blue-950">{design.title}</h3>
                    <p className="text-blue-950/80 mt-1 font-body">{design.description}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="shadow-strong-outset-heavy active:shadow-strong-inset text-blue-950 -left-4 transition-all duration-300 hover:shadow-glow-primary" />
          <CarouselNext className="shadow-strong-outset-heavy active:shadow-strong-inset text-blue-950 -right-4 transition-all duration-300 hover:shadow-glow-primary" />
        </Carousel>
      </div>
    </section>
  );
}
