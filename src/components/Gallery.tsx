import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import bakeryInterior from "@/assets/bakery-interior.jpg";
import cakeShowcase from "@/assets/cake-showcase.jpg";
import artisanBreads from "@/assets/artisan-breads.jpg";
import cakesSelection from "@/assets/cakes-selection.jpg";

const galleryItems = [
  {
    id: 1,
    image: bakeryInterior,
    title: "Our Cozy Bakery",
    description: "Step into our warm, inviting space filled with the aroma of fresh baking"
  },
  {
    id: 2,
    image: cakeShowcase,
    title: "Elegant Celebrations",
    description: "Custom cakes that make every celebration unforgettable"
  },
  {
    id: 3,
    image: artisanBreads,
    title: "Artisan Craftsmanship",
    description: "Traditional techniques meet modern perfection in every loaf"
  },
  {
    id: 4,
    image: cakesSelection,
    title: "Sweet Temptations",
    description: "Indulgent treats crafted with passion and premium ingredients"
  }
];

export const Gallery = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-bakery-cream to-bakery-soft/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold text-bakery-brown mb-4">A Feast for the Eyes</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every creation tells a story of passion, tradition, and artistry. 
            Experience the beauty that goes into every bite.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.id}
              animation="scale-in"
              delay={index * 120}
              className={index === 0 ? 'md:col-span-2' : ''}
            >
            <Card 
              className={`group overflow-hidden border-none shadow-soft hover:shadow-warm transition-all duration-500 hover:-translate-y-1`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                    index === 0 ? 'h-96' : 'h-64'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-bakery-cream transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-bakery-cream/90">{item.description}</p>
                </div>
              </div>
            </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-16" delay={200}>
          <p className="text-2xl text-bakery-brown font-medium mb-6">
            "Every day, we create edible art that brings joy to your table"
          </p>
          <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
        </Reveal>
      </div>
    </section>
  );
};