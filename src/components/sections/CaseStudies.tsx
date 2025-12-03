"use client";

import { caseStudies } from "@/lib/data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { ArrowUpRight, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";

export function CaseStudies() {
  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">
            UI/UX Case Studies
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            A selection of my UI/UX design work, demonstrating my process and results.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto mt-16"
        >
          <CarouselContent>
            {caseStudies.map((study) => (
              <CarouselItem key={study.title} className="md:basis-1/2">
                <div className="p-4 h-full">
                  <Card className="bg-white/30 backdrop-blur-xl border-none shadow-strong-outset-heavy flex flex-col h-full hover:-translate-y-2 hover:shadow-glow-primary transition-transform duration-300">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-blue-950 text-2xl">{study.title}</CardTitle>
                          <div className="flex gap-2 pt-2">
                            {study.tags.map(tag => <Badge key={tag} variant="secondary" className="bg-black/5 text-blue-950/80 border border-black/10 shadow-strong-outset">{tag}</Badge>)}
                          </div>
                        </div>
                         <a href={study.link} target="_blank" rel="noopener noreferrer" className="shrink-0">
                          <Button variant="outline" className="rounded-full border-blue-950/50 text-blue-950 bg-transparent shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
                            Visit Site <ArrowUpRight className="ml-2 h-4 w-4" />
                          </Button>
                        </a>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground">{study.description}</p>
                    </CardContent>
                    <CardFooter className="flex justify-start">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="link" className="text-primary p-0 text-lg hover:text-pink-500 transition-colors">
                            <Eye className="mr-2 h-5 w-5" /> Preview Site
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-7xl w-full h-[90vh] bg-white/50 backdrop-blur-2xl p-0 border-none shadow-strong-outset-heavy">
                          <DialogHeader className="p-4 border-b border-black/10">
                            <DialogTitle>{study.title} - Live Preview</DialogTitle>
                          </DialogHeader>
                          <iframe
                            src={study.link}
                            title={`${study.title} Preview`}
                            className="w-full h-full"
                            sandbox="allow-scripts allow-same-origin"
                          />
                        </DialogContent>
                      </Dialog>
                    </CardFooter>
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
