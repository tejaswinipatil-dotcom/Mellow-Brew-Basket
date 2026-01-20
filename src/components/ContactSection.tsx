import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Visit Us Today</h2>
            <p className="text-lg text-muted-foreground">
              Come experience the Bean & Brew difference in person
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-coffee-brown">
                  <MapPin className="h-5 w-5" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Bean & Brew Cafe</h4>
                  <p className="text-muted-foreground">
                    123 Coffee Street<br />
                    Downtown District<br />
                    Mumbai, Maharashtra 400001
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Located in the heart of downtown, just a 2-minute walk from the metro station.
                    Look for our warm wooden storefront with the Bean & Brew sign!
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-coffee-brown">
                  <Clock className="h-5 w-5" />
                  Hours & Contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Opening Hours</h4>
                  <div className="space-y-1 text-muted-foreground">
                    <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                    <p>Saturday - Sunday: 8:00 AM - 9:00 PM</p>
                  </div>
                </div>
                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-coffee-brown" />
                    <span className="text-muted-foreground">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-coffee-brown" />
                    <span className="text-muted-foreground">hello@beanandbrew.cafe</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8 bg-gradient-to-r from-coffee-brown/5 to-muted-orange/5 border-coffee-brown/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-semibold mb-4 text-coffee-brown">Special Events & Catering</h3>
              <p className="text-muted-foreground mb-4">
                Planning a meeting, celebration, or special event? We offer catering services and 
                can host private events in our cozy space. Contact us to discuss your needs!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:+919876543210" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-coffee-brown text-cream rounded-lg hover:bg-coffee-brown/90 transition-colors"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Us
                </a>
                <a 
                  href="mailto:hello@beanandbrew.cafe" 
                  className="inline-flex items-center justify-center px-6 py-3 border border-coffee-brown text-coffee-brown rounded-lg hover:bg-coffee-brown hover:text-cream transition-colors"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};