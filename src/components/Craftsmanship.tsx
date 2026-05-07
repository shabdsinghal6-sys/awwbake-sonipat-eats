import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Heart, Sparkles, Award } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import bakingProcess from "@/assets/baking-process.jpg";

const craftSteps = [
  {
    icon: Heart,
    title: "Selected with Love",
    description: "Premium ingredients sourced from trusted local suppliers",
    time: "Every Morning"
  },
  {
    icon: Sparkles,
    title: "Artisan Techniques",
    description: "Traditional methods passed down through generations",
    time: "Time-Honored"
  },
  {
    icon: Clock,
    title: "Perfect Timing",
    description: "Each product baked at the optimal time for maximum freshness",
    time: "Daily Fresh"
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Every item carefully inspected before reaching your table",
    time: "Always"
  }
];

export const Craftsmanship = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-bakery-warm bg-bakery-soft">
            The Art of Baking
          </Badge>
          <h2 className="text-4xl font-bold text-bakery-brown mb-4">
            Where Tradition Meets Perfection
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Behind every delicious bite lies hours of careful preparation, 
            traditional techniques, and an unwavering commitment to excellence.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <Reveal animation="fade-in-left" className="relative">
            <div className="absolute -inset-4 bg-gradient-warm rounded-2xl opacity-20 blur-xl animate-pulse" />
            <img 
              src={bakingProcess} 
              alt="Master baker at work"
              className="relative rounded-2xl shadow-warm w-full h-96 object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
            <div className="absolute top-6 left-6 bg-bakery-cream/90 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm font-semibold text-bakery-brown">Master Baker at Work</span>
            </div>
          </Reveal>

          <Reveal animation="fade-in-right" className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-bakery-brown mb-6">
                The Magic Behind Every Creation
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Our master bakers begin each day before dawn, carefully preparing 
                each recipe with the same attention to detail that has made us 
                Sonipat's favorite bakery.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                From the gentle folding of delicate pastry dough to the precise 
                timing of our signature breads, every step is a testament to our 
                commitment to excellence.
              </p>
            </div>

            <div className="grid gap-4">
              {craftSteps.map((step, index) => (
                <Card key={index} className="border-bakery-warm/10 hover:border-bakery-warm/30 transition-all duration-300 hover:translate-x-2 hover:shadow-soft">
                  <CardContent className="flex items-center p-4">
                    <div className="w-12 h-12 bg-bakery-soft rounded-full flex items-center justify-center mr-4 transition-transform duration-300 group-hover:rotate-12">
                      <step.icon className="h-6 w-6 text-bakery-warm" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-bakery-brown">{step.title}</h4>
                        <Badge variant="outline" className="text-xs text-bakery-warm border-bakery-warm/30">
                          {step.time}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal animation="scale-in" className="bg-gradient-to-r from-bakery-soft/50 to-bakery-cream/50 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-bakery-brown mb-4">
            Taste the Difference
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
            When you choose Aww Bake, you're not just ordering baked goods – 
            you're experiencing the culmination of passion, skill, and tradition.
          </p>
          <div className="flex justify-center items-center space-x-8 text-bakery-brown">
            <div className="text-center">
              <div className="text-2xl font-bold text-bakery-warm">4AM</div>
              <div className="text-sm">Daily Start</div>
            </div>
            <div className="w-1 h-12 bg-bakery-warm/30 rounded-full" />
            <div className="text-center">
              <div className="text-2xl font-bold text-bakery-warm">12+</div>
              <div className="text-sm">Hours Prep</div>
            </div>
            <div className="w-1 h-12 bg-bakery-warm/30 rounded-full" />
            <div className="text-center">
              <div className="text-2xl font-bold text-bakery-warm">100%</div>
              <div className="text-sm">Fresh Daily</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};