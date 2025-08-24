import { Heart, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-bakery-brown text-bakery-cream">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-bakery-gold">Aww Bake</h3>
            <p className="text-bakery-cream/80 leading-relaxed">
              Your favorite local bakery in Sonipat, serving fresh baked goods 
              with love and tradition since day one.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="text-bakery-cream hover:text-bakery-gold hover:bg-bakery-cream/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-bakery-cream hover:text-bakery-gold hover:bg-bakery-cream/10">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-bakery-cream hover:text-bakery-gold hover:bg-bakery-cream/10">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-bakery-gold">Quick Links</h4>
            <div className="space-y-2">
              <a href="#home" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Home</a>
              <a href="#menu" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Menu</a>
              <a href="#about" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">About Us</a>
              <a href="#contact" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Contact</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-bakery-gold">Categories</h4>
            <div className="space-y-2">
              <a href="#" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Custom Cakes</a>
              <a href="#" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Fresh Breads</a>
              <a href="#" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Pastries</a>
              <a href="#" className="block text-bakery-cream/80 hover:text-bakery-gold transition-colors">Seasonal Specials</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-bakery-gold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-bakery-gold" />
                <span className="text-bakery-cream/80 text-sm">123 Main Market, Sonipat</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-bakery-gold" />
                <span className="text-bakery-cream/80 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-bakery-gold" />
                <span className="text-bakery-cream/80 text-sm">orders@awwbake.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-bakery-cream/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-bakery-cream/60 text-sm">
              © 2024 Aww Bake Sonipat. All rights reserved.
            </p>
            <p className="flex items-center text-bakery-cream/60 text-sm mt-4 md:mt-0">
              Made with <Heart className="h-4 w-4 mx-1 text-bakery-gold fill-current" /> for Sonipat
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};