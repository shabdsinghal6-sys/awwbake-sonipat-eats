import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Heart } from "lucide-react";
import cakesSelection from "@/assets/cakes-selection.jpg";
import breadsPastries from "@/assets/breads-pastries.jpg";

const menuItems = [
  {
    id: 1,
    name: "Custom Cakes",
    description: "Designer cakes for birthdays, anniversaries, and special occasions",
    price: "₹500 - ₹2000",
    image: cakesSelection,
    category: "Cakes",
    popular: true
  },
  {
    id: 2,
    name: "Fresh Croissants",
    description: "Buttery, flaky croissants baked fresh every morning",
    price: "₹80 - ₹120",
    image: breadsPastries,
    category: "Pastries",
    popular: false
  },
  {
    id: 3,
    name: "Artisan Breads",
    description: "Traditional breads made with premium ingredients",
    price: "₹60 - ₹150",
    image: breadsPastries,
    category: "Breads",
    popular: true
  },
  {
    id: 4,
    name: "Sweet Pastries",
    description: "Delicate pastries filled with seasonal fruits and cream",
    price: "₹100 - ₹200",
    image: cakesSelection,
    category: "Pastries",
    popular: false
  }
];

export const MenuSection = () => {
  return (
    <section id="menu" className="py-20 bg-bakery-soft/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-bakery-brown mb-4">Our Fresh Menu</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our range of freshly baked goods, made with love and the finest ingredients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Button variant="hero" className="h-12">All Items</Button>
          <Button variant="soft" className="h-12">Cakes</Button>
          <Button variant="soft" className="h-12">Pastries</Button>
          <Button variant="soft" className="h-12">Breads</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {menuItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 border-bakery-warm/10">
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                {item.popular && (
                  <div className="absolute top-4 left-4 bg-bakery-gold text-bakery-brown px-3 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </div>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-bakery-brown">{item.name}</CardTitle>
                    <CardDescription className="text-muted-foreground mt-2">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-bakery-warm">{item.price}</span>
                  <Button variant="order" className="px-6">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg" className="px-12">
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
};