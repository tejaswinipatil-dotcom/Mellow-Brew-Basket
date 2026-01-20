import { ShoppingCart, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
}

export const Header = ({ cartItemCount, onCartClick }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Coffee className="h-8 w-8 text-coffee-brown" />
          <h1 className="text-2xl font-bold text-foreground">Bean & Brew</h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#menu" className="text-foreground hover:text-coffee-brown transition-colors">
            Menu
          </a>
          <a href="#about" className="text-foreground hover:text-coffee-brown transition-colors">
            About
          </a>
          <a href="#contact" className="text-foreground hover:text-coffee-brown transition-colors">
            Contact
          </a>
        </nav>
        
        <Button
          variant="outline"
          size="sm"
          onClick={onCartClick}
          className="relative"
        >
          <ShoppingCart className="h-4 w-4" />
          {cartItemCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {cartItemCount}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
};