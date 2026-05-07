import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Heart } from "lucide-react";
import { Reveal } from "@/components/Reveal";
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
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold text-bakery-brown mb-4">Our Signature Creations</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Each item is a masterpiece, crafted with passion and perfection. 
            Discover the artistry behind every bite.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Button variant="hero" className="h-12">All Creations</Button>
          <Button variant="soft" className="h-12">Cakes</Button>
          <Button variant="soft" className="h-12">Pastries</Button>
          <Button variant="soft" className="h-12">Breads</Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {menuItems.map((item, index) => (
            <Reveal key={item.id} animation="fade-in" delay={index * 120}>
            <Card className="group hover:shadow-warm transition-all duration-500 border-bakery-warm/10 overflow-hidden bg-gradient-to-br from-background to-bakery-soft/20 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-brown/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {item.popular && (
                  <div className="absolute top-4 left-4 bg-bakery-gold text-bakery-brown px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    ✨ Signature
                  </div>
                )}
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute top-4 right-4 bg-bakery-cream/90 hover:bg-bakery-cream text-bakery-brown hover:text-bakery-warm shadow-lg"
                >
                  <Heart className="h-4 w-4" />
                </Button>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Button variant="order" size="sm" className="shadow-lg">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Order
                  </Button>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl text-bakery-brown group-hover:text-bakery-warm transition-colors">
                  {item.name}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-bold text-bakery-warm">{item.price}</span>
                    <div className="text-sm text-muted-foreground mt-1">Made fresh daily</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-bakery-brown mb-1">{item.category}</div>
                    <div className="flex items-center text-xs text-bakery-warm">
                      <div className="w-2 h-2 bg-bakery-gold rounded-full mr-1 animate-pulse"></div>
                      Available now
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-16 bg-gradient-to-r from-bakery-soft/50 to-bakery-cream/50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-bakery-brown mb-4">
            Ready to Experience the Magic?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Each creation tells a story of tradition, passion, and artistry. 
            Let us bring that story to your table.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="px-12">
              Explore Full Collection
            </Button>
            <Button variant="soft" size="lg" className="px-12">
              Learn About Custom Creations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};