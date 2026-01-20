import { CartItem, Bill } from '@/types/cafe';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

interface CartProps {
  cartItems: CartItem[];
  bill: Bill;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onProceedToBill: () => void;
}

export const Cart = ({ 
  cartItems, 
  bill, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  onProceedToBill 
}: CartProps) => {
  if (cartItems.length === 0) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">Your cart is empty</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart
          </CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onClearCart}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex-1">
              <h4 className="font-medium text-sm">{item.name}</h4>
              <p className="text-sm text-muted-foreground">₹{item.price} each</p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="h-8 w-8 p-0"
              >
                <Minus className="h-3 w-3" />
              </Button>
              
              <Badge variant="secondary" className="min-w-[2rem] justify-center">
                {item.quantity}
              </Badge>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="h-8 w-8 p-0"
              >
                <Plus className="h-3 w-3" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onRemoveItem(item.id)}
                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}
        
        <Separator />
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span>₹{bill.subtotal}</span>
          </div>
          
          {bill.discountPercentage > 0 && (
            <div className="flex justify-between text-sm text-soft-green">
              <span>Discount ({bill.discountPercentage}%):</span>
              <span>-₹{bill.discount}</span>
            </div>
          )}
          
          <Separator />
          
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span className="text-coffee-brown">₹{bill.total}</span>
          </div>
        </div>
        
        <Button 
          onClick={onProceedToBill}
          className="w-full bg-coffee-brown hover:bg-coffee-brown/90 text-cream"
        >
          View Bill Details
        </Button>
      </CardContent>
    </Card>
  );
};