import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { MenuSection } from '@/components/MenuSection';
import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { CartModal } from '@/components/CartModal';
import { BillModal } from '@/components/BillModal';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBillOpen, setIsBillOpen] = useState(false);
  const { toast } = useToast();
  
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    calculateBill,
    itemCount
  } = useCart();

  const bill = calculateBill();

  const handleAddToCart = (item: any) => {
    addToCart(item);
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  const handleProceedToBill = () => {
    setIsCartOpen(false);
    setIsBillOpen(true);
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItemCount={itemCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <Hero />
      
      <MenuSection onAddToCart={handleAddToCart} />
      
      <AboutSection />
      
      <ContactSection />
      
      <Footer />
      
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        bill={bill}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={handleClearCart}
        onProceedToBill={handleProceedToBill}
      />
      
      <BillModal
        isOpen={isBillOpen}
        onClose={() => setIsBillOpen(false)}
        bill={bill}
        onClearCart={clearCart}
      />
    </div>
  );
};

export default Index;
