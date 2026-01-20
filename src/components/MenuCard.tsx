import { MenuItem } from '@/types/cafe';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export const MenuCard = ({ item, onAddToCart }: MenuCardProps) => {
  return (
    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:shadow-coffee-brown/20 bg-gradient-to-b from-card to-card/80 overflow-hidden">
      {item.image && (
        <div className="aspect-square w-full overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-foreground">
              {item.name}
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1">
              {item.description}
            </CardDescription>
          </div>
          <div className="text-right ml-4">
            <span className="text-2xl font-bold text-coffee-brown">
              ₹{item.price}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Button 
          onClick={() => onAddToCart(item)}
          className="w-full bg-coffee-brown hover:bg-coffee-brown/90 text-cream"
          size="sm"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};