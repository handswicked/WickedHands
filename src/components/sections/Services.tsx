import { services } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">My Expertise</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-blue-950/80">
            I offer a versatile range of design services to transform your vision into a stunning reality.
          </p>
        </div>
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group text-center p-6 bg-white/30 backdrop-blur-xl border-none shadow-strong-outset-heavy hover:-translate-y-2 hover:shadow-glow-primary-edge transition-all duration-300"
            >
              <CardHeader className="items-center">
                <div className="h-20 w-20 rounded-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-white shadow-strong-inset-heavy">
                  <service.icon className="w-10 h-10 text-pink-500 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <CardTitle className="mt-6 text-xl text-blue-950">{service.title}</CardTitle>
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
