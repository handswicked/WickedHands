"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitContactForm, type ContactFormState } from "@/app/actions";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { socialLinks } from "@/lib/data";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full text-lg rounded-full bg-blue-950 text-white shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export function Contact() {
  const initialState: ContactFormState = { message: "" };
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.issues) {
        toast({
          title: "Please fix the errors",
          description: state.issues.join("\n"),
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success!",
          description: state.message,
        });
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">Get in Touch</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            Have a project in mind? Let's create something wicked together.
          </p>
        </div>
        <div className="mt-16 max-w-2xl mx-auto">
          <form ref={formRef} action={formAction} className="space-y-8">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-blue-950/80">Name</Label>
              <Input id="name" name="name" type="text" placeholder="Your Name" required className="bg-white/50 shadow-strong-inset border-black/10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-blue-950/80">Email</Label>
              <Input id="email" name="email" type="email" placeholder="your.email@example.com" required className="bg-white/50 shadow-strong-inset border-black/10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-blue-950/80">Message</Label>
              <Textarea id="message" name="message" placeholder="Tell me about your project..." required rows={6} className="bg-white/50 shadow-strong-inset border-black/10" />
            </div>
            <SubmitButton />
          </form>
          <div className="mt-12 flex justify-center items-center gap-4">
            {socialLinks.map((link) => (
                <Button key={link.name} variant="ghost" size="icon" asChild className="rounded-full h-14 w-14 text-blue-950 shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
                <a href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer">
                    <link.icon className="h-6 w-6" />
                </a>
                </Button>
            ))}
         </div>
        </div>
      </div>
    </section>
  );
}
