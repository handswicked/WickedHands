import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

const skills = ['UI Design', 'UX Research', 'Prototyping', 'Branding', 'Graphic Design', 'Figma', 'Adobe Suite', 'HTML/CSS'];

export function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-me-floating');

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
            {aboutImage && (
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative w-full h-full min-h-[300px] md:min-h-[400px] cursor-pointer group">
                    <div className="absolute inset-0 animate-pulse-slow group-hover:animate-none">
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
                      <div className="absolute inset-8 bg-primary/10 rounded-full blur-3xl animation-delay-2000"></div>
                    </div>
                    <Image
                      src={aboutImage.imageUrl}
                      alt={aboutImage.description}
                      fill
                      className="object-contain animate-float group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={aboutImage.imageHint}
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl w-full h-[80vh] bg-white/50 backdrop-blur-2xl p-4 border-none shadow-strong-outset-heavy">
                   <Image
                      src={aboutImage.imageUrl}
                      alt={aboutImage.description}
                      fill
                      className="object-contain rounded-lg"
                    />
                </DialogContent>
              </Dialog>
            )}
          </div>
          <div className="md:col-span-3">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">About Me</h2>
            <p className="mt-6 text-lg text-blue-950/80 leading-relaxed">
              I am a creative designer with a passion for building beautiful and functional digital products. My design philosophy is centered around empathy for the user, a meticulous attention to detail, and a commitment to solving complex problems with simple, elegant solutions. I believe that great design is not just about aesthetics, but about creating meaningful connections between people and technology.
            </p>
            <Separator className="my-8 bg-blue-950/20" />
            <h3 className="text-2xl font-semibold text-blue-950">My Skills</h3>
            <div className="mt-4 flex flex-wrap gap-4">
              {skills.map(skill => (
                <div key={skill} className="px-5 py-2 rounded-full bg-white shadow-strong-outset text-sm font-medium text-blue-950 border border-black/5">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
