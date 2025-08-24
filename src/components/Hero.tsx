import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Star } from "lucide-react";
import heroBakery from "@/assets/hero-bakery.jpg";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-[600px] flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBakery})` }}
      >
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }}></div>
      </div>
      
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2 text-bakery-gold mb-4">
            <Star className="h-5 w-5 fill-current" />
            <Star className="h-5 w-5 fill-current" />
            <Star className="h-5 w-5 fill-current" />
            <Star className="h-5 w-5 fill-current" />
            <Star className="h-5 w-5 fill-current" />
            <span className="text-bakery-cream ml-2">500+ Happy Customers</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-bakery-cream mb-6 leading-tight">
            Artistry in
            <span className="block text-bakery-gold">Every Bite</span>
          </h1>
          
          <p className="text-xl text-bakery-cream/90 mb-8 leading-relaxed">
            Where tradition meets passion. Discover the story behind Sonipat's most beloved bakery, 
            where each creation is a masterpiece crafted with love and time-honored techniques.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button variant="hero" size="lg" className="text-lg px-8">
              Discover Our Story
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="soft" size="lg" className="text-lg px-8">
              Explore Creations
            </Button>
          </div>
          
          <div className="flex items-center space-x-6 text-bakery-cream/80">
            <div className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              <span>Same Day Delivery</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-bakery-gold rounded-full mr-2"></span>
              <span>Fresh Daily</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};