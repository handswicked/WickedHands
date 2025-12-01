import { services } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-amber-400 text-transparent bg-clip-text">Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Offering a range of design services to bring your vision to life.
          </p>
        </div>
        <div className="mt-20 relative">
          <div className="absolute top-8 left-0 w-full h-px bg-border" />
          <div className="horizontal-scroll-container">
            <div className="w-16 flex-shrink-0"></div> {/* Spacer */}
            {services.map((service, index) => (
              <div key={index} className="hanger-item w-72">
                <div className="hanger-top"></div>
                <div className="hanger-dot"></div>
                <Card className="w-full text-center p-6 shadow-neumorphic-outset group hover:-translate-y-2 hover:shadow-glow-accent transition-all duration-300">
                  <CardHeader className="items-center pt-8">
                    <div className="h-16 w-16 rounded-full flex items-center justify-center bg-background shadow-neumorphic-inset">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
             <div className="w-16 flex-shrink-0"></div> {/* Spacer */}
          </div>
        </div>
      </div>
    </section>
  );
}
