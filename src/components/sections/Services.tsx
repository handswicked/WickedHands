import { services } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-400 text-transparent bg-clip-text">Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Offering a range of design services to bring your vision to life.
          </p>
        </div>
        <div className="mt-20 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-border rounded-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 pt-8">
            {services.map((service, index) => (
              <div key={index} className="relative flex flex-col items-center group">
                <div className="absolute -top-6 w-1 h-8 bg-border z-10"></div>
                <div className="absolute -top-8 w-6 h-6 rounded-full bg-primary ring-4 ring-background shadow-md z-20"></div>
                <Card className="w-full text-center p-6 shadow-neumorphic-outset group-hover:-translate-y-2 group-hover:shadow-glow-accent transition-all duration-300">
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
          </div>
        </div>
      </div>
    </section>
  );
}
