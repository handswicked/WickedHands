import { testimonials } from "@/lib/data";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">What My Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            Real feedback from amazing people I've had the pleasure to work with.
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
                  <Card className="shadow-strong-inset-heavy p-8 bg-white/50 backdrop-blur-xl border-none">
                    <CardContent className="p-0 flex flex-col items-center text-center">
                       <div className="flex text-yellow-400 gap-1 mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
                      </div>
                      <blockquote className="text-lg italic text-blue-950/90 max-w-2xl">
                        "{testimonial.quote}"
                      </blockquote>
                       <div className="mt-6 flex items-center gap-4">
                         <Image
                            src={testimonial.image.imageUrl}
                            alt={testimonial.author}
                            width={60}
                            height={60}
                            className="rounded-full shadow-strong-outset-heavy"
                            data-ai-hint={testimonial.image.imageHint}
                          />
                          <div>
                             <p className="font-bold text-lg bg-gradient-to-r from-pink-500 to-orange-400 text-transparent bg-clip-text">{testimonial.author}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                       </div>
                    </CardContent>
                  </Card>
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
