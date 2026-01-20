import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Cart } from './Cart';
import { CartItem, Bill } from '@/types/cafe';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  bill: Bill;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onProceedToBill: () => void;
}

export const CartModal = ({
  isOpen,
  onClose,
  cartItems,
  bill,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToBill
}: CartModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0">
        <Cart
          cartItems={cartItems}
          bill={bill}
          onUpdateQuantity={onUpdateQuantity}
          onRemoveItem={onRemoveItem}
          onClearCart={onClearCart}
          onProceedToBill={onProceedToBill}
        />
      </DialogContent>
    </Dialog>
  );
};