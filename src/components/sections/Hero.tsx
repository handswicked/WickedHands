"use client";

import { Button } from "../ui/button";
import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

export function Hero() {

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center text-center px-4 overflow-hidden">
       <div className="absolute inset-0 z-0 opacity-40">
         <div className="absolute inset-0 animate-blob mix-blend-soft-light filter blur-3xl">
           <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300 rounded-full"></div>
           <div className="absolute top-0 right-0 w-96 h-96 bg-purple-300 rounded-full animation-delay-2000"></div>
           <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-300 rounded-full animation-delay-4000"></div>
         </div>
       </div>

      <div className="grid md:grid-cols-2 items-center gap-8 max-w-7xl mx-auto z-10">
        <div className="relative order-2 md:order-1 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-blue-950 from-30% via-pink-500 to-orange-400">
            Design with Wicked Hands
          </h1>
          <p className="mt-6 max-w-3xl mx-auto md:mx-0 text-lg md:text-xl text-blue-950/80">
            A passionate UI/UX and Graphic Designer crafting elegant, intuitive, and unforgettable digital experiences that blend artistry with technology.
          </p>
          <div className="mt-10 flex gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="text-lg px-8 py-6 rounded-full bg-blue-950 text-white shadow-strong-outset-heavy hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
              <a href="#contact">Hire Me</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-transparent border-blue-950/50 text-blue-950 shadow-strong-outset-heavy hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
              <a href="/resume" target="_blank">View Resume</a>
            </Button>
          </div>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <div className="relative order-1 md:order-2 w-full h-full min-h-[300px] md:min-h-[500px] cursor-pointer group">
              <div className="absolute inset-0 animate-pulse-slow group-hover:animate-none">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="absolute inset-8 bg-primary/10 rounded-full blur-3xl animation-delay-2000"></div>
              </div>
              <Image
                src="https://res.cloudinary.com/dgllf39gx/image/upload/v1764790187/developpement-conception-web-concept-codage-rendu-3d_572774-370__1_-removebg-preview_kushfz.png"
                alt="3D Web Development Concept"
                fill
                className="object-contain animate-float group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-4xl w-full h-[80vh] bg-white/50 backdrop-blur-2xl p-4 border-none shadow-strong-outset-heavy">
              <Image
                src="https://res.cloudinary.com/dgllf39gx/image/upload/v1764790187/developpement-conception-web-concept-codage-rendu-3d_572774-370__1_-removebg-preview_kushfz.png"
                alt="3D Web Development Concept"
                fill
                className="object-contain rounded-lg"
              />
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
