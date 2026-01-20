import { Coffee, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-coffee-brown text-cream py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-6 w-6" />
              <h3 className="text-xl font-bold">Bean & Brew</h3>
            </div>
            <p className="text-cream/80 text-sm">
              Crafting exceptional coffee experiences with passion and care since 2018.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><a href="#menu" className="hover:text-cream transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-cream transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-cream transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Contact Info</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>123 Coffee Street, Mumbai</li>
              <li>+91 98765 43210</li>
              <li>hello@beanandbrew.cafe</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-cream/20 mt-8 pt-6 text-center">
          <p className="text-sm text-cream/80 flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-muted-orange" /> for coffee lovers
          </p>
        </div>
      </div>
    </footer>
  );
};