import { Bill } from '@/types/cafe';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Receipt, CheckCircle } from 'lucide-react';

interface BillModalProps {
  isOpen: boolean;
  onClose: () => void;
  bill: Bill;
  onClearCart: () => void;
}

export const BillModal = ({ isOpen, onClose, bill, onClearCart }: BillModalProps) => {
  const handlePayment = () => {
    onClearCart();
    onClose();
    // Here you would typically integrate with a payment gateway
    alert('Payment successful! Thank you for your order.');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Order Summary
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Order Items */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Items Ordered:</h3>
            {bill.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      ×{item.quantity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">₹{item.price} each</p>
                </div>
                <span className="font-semibold">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          
          <Separator />
          
          {/* Bill Calculation */}
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{bill.subtotal}</span>
            </div>
            
            {bill.discountPercentage > 0 && (
              <>
                <div className="flex justify-between text-soft-green">
                  <span>Discount ({bill.discountPercentage}% off):</span>
                  <span>-₹{bill.discount}</span>
                </div>
                <div className="text-sm text-muted-foreground p-3 rounded-lg bg-soft-green/10 border border-soft-green/20">
                  🎉 Congratulations! You've earned a {bill.discountPercentage}% discount 
                  {bill.discountPercentage === 15 ? ' for orders above ₹300' : ' for orders above ₹500'}
                </div>
              </>
            )}
            
            <Separator />
            
            <div className="flex justify-between text-xl font-bold">
              <span>Total Amount:</span>
              <span className="text-coffee-brown">₹{bill.total}</span>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
            >
              Back to Cart
            </Button>
            <Button 
              onClick={handlePayment}
              className="flex-1 bg-coffee-brown hover:bg-coffee-brown/90 text-cream"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Pay Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};