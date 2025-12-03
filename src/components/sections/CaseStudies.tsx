import { caseStudies } from "@/lib/data";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { ArrowRight } from "lucide-react";

export function CaseStudies() {
  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">Case Studies</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            A selection of my UI/UX design work.
          </p>
        </div>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <Card key={study.title} className="overflow-hidden shadow-strong-outset group bg-white/30 border-black/10 hover:shadow-glow-primary transition-all duration-300 hover:-translate-y-2">
              <div className="overflow-hidden">
                <Image
                  src={study.image.imageUrl}
                  alt={study.image.description}
                  width={600}
                  height={400}
                  className="object-cover w-full h-48 group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint={study.image.imageHint}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-blue-950">{study.title}</CardTitle>
                <div className="flex gap-2 pt-2">
                  {study.tags.map(tag => <Badge key={tag} variant="secondary" className="bg-black/5 text-blue-950/80 border border-black/10">{tag}</Badge>)}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{study.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="link" className="text-primary p-0">
                  Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
