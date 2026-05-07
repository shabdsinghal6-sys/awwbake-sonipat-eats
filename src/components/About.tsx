import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Clock, Users, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const features = [
  {
    icon: Clock,
    title: "Fresh Daily",
    description: "All our products are baked fresh every morning using traditional recipes"
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "We use only the finest ingredients sourced from trusted suppliers"
  },
  {
    icon: Users,
    title: "Family Owned",
    description: "A local Sonipat bakery serving the community with love and dedication"
  },
  {
    icon: Sparkles,
    title: "Custom Orders",
    description: "Special occasion cakes and custom designs made to your specifications"
  }
];

export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold text-bakery-brown mb-4">Why Choose Aww Bake?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Since our establishment, we've been committed to bringing you the finest baked goods 
            with traditional techniques and modern convenience.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Reveal key={index} animation="scale-in" delay={index * 100}>
            <Card className="text-center group hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border-bakery-warm/10 h-full">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-bakery-soft rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-bakery-warm/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <feature.icon className="h-8 w-8 text-bakery-warm transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-semibold text-bakery-brown mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
            </Reveal>
          ))}
        </div>

        <div className="bg-bakery-soft/30 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-bakery-brown mb-6">Our Story</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Aww Bake started with a simple mission: to bring the warmth and joy of freshly 
                baked goods to every home in Sonipat. Our passionate bakers work tirelessly 
                to create products that not only taste amazing but also bring people together.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From birthday celebrations to daily treats, we're here to make every moment 
                a little sweeter. With our online ordering system, enjoying premium baked 
                goods has never been easier.
              </p>
              <Button variant="hero" size="lg">
                Visit Us & Experience the Magic
              </Button>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-bakery-warm rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-bakery-cream">5+</span>
                </div>
                <div>
                  <h4 className="font-semibold text-bakery-brown">Years of Excellence</h4>
                  <p className="text-sm text-muted-foreground">Serving Sonipat with dedication</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-bakery-warm rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-bakery-cream">500+</span>
                </div>
                <div>
                  <h4 className="font-semibold text-bakery-brown">Happy Customers</h4>
                  <p className="text-sm text-muted-foreground">And counting every day</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-bakery-warm rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-bakery-cream">50+</span>
                </div>
                <div>
                  <h4 className="font-semibold text-bakery-brown">Products</h4>
                  <p className="text-sm text-muted-foreground">Fresh varieties daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};