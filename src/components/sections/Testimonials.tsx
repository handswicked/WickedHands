import { clients, testimonials } from "@/lib/data";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-amber-400 text-transparent bg-clip-text">Trusted By</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Hear what my clients have to say about my work.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-16"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-4">
                  <Card className="shadow-neumorphic-inset p-8 bg-secondary/50 border-border/50">
                    <CardContent className="p-0 flex flex-col items-center text-center">
                      <Image
                        src={testimonial.image.imageUrl}
                        alt={testimonial.author}
                        width={80}
                        height={80}
                        className="rounded-full mb-4 shadow-neumorphic-outset"
                        data-ai-hint={testimonial.image.imageHint}
                      />
                      <blockquote className="text-lg italic text-foreground/90">
                        "{testimonial.quote}"
                      </blockquote>
                      <p className="mt-4 font-bold text-primary">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="shadow-neumorphic-outset active:shadow-neumorphic-inset" />
          <CarouselNext className="shadow-neumorphic-outset active:shadow-neumorphic-inset" />
        </Carousel>

        <div className="mt-24">
            <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">
                {clients.map((client) => (
                    <div key={client.id} className="grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300" title={client.description}>
                        <Image 
                            src={client.imageUrl}
                            alt={client.description}
                            width={120}
                            height={60}
                            className="object-contain"
                            data-ai-hint={client.imageHint}
                        />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
