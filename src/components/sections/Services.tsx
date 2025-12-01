import { services } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Offering a range of design services to bring your vision to life.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center p-6 shadow-neumorphic-outset hover:-translate-y-2 hover:shadow-glow-accent transition-all duration-300">
              <CardHeader className="items-center">
                <div className="h-16 w-16 rounded-full flex items-center justify-center bg-background shadow-neumorphic-inset">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
