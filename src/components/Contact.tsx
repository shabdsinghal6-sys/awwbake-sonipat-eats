import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-bakery-soft/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-bakery-brown mb-4">Get in Touch</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about our products or want to place a custom order? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card className="border-bakery-warm/10">
              <CardHeader>
                <CardTitle className="flex items-center text-bakery-brown">
                  <MapPin className="h-5 w-5 mr-3 text-bakery-warm" />
                  Visit Our Bakery
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  123 Main Market, Sector 15<br />
                  Sonipat, Haryana 131001
                </p>
              </CardContent>
            </Card>

            <Card className="border-bakery-warm/10">
              <CardHeader>
                <CardTitle className="flex items-center text-bakery-brown">
                  <Phone className="h-5 w-5 mr-3 text-bakery-warm" />
                  Call Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  +91 98765 43210<br />
                  +91 98765 43211
                </p>
              </CardContent>
            </Card>

            <Card className="border-bakery-warm/10">
              <CardHeader>
                <CardTitle className="flex items-center text-bakery-brown">
                  <Clock className="h-5 w-5 mr-3 text-bakery-warm" />
                  Opening Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-muted-foreground">
                  <p>Monday - Saturday: 7:00 AM - 9:00 PM</p>
                  <p>Sunday: 8:00 AM - 8:00 PM</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-bakery-warm/10">
              <CardHeader>
                <CardTitle className="flex items-center text-bakery-brown">
                  <Mail className="h-5 w-5 mr-3 text-bakery-warm" />
                  Email Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  orders@awwbake.com<br />
                  info@awwbake.com
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-bakery-warm/10">
            <CardHeader>
              <CardTitle className="text-bakery-brown">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-bakery-brown mb-2 block">Name</label>
                  <Input placeholder="Your full name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-bakery-brown mb-2 block">Phone</label>
                  <Input placeholder="Your phone number" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-bakery-brown mb-2 block">Email</label>
                <Input type="email" placeholder="your.email@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-bakery-brown mb-2 block">Message</label>
                <Textarea 
                  placeholder="Tell us about your requirements or questions..."
                  className="min-h-[120px]"
                />
              </div>
              <Button variant="hero" className="w-full">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};