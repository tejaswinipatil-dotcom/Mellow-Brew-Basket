import cafeHero from '@/assets/cafe-hero.jpg';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${cafeHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-brown/80 to-coffee-brown/40" />
      </div>
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Welcome to
          <span className="block text-muted-orange">Bean & Brew</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-cream/90">
          Crafting exceptional coffee experiences with locally sourced beans and artisanal pastries
        </p>
        <Button 
          size="lg" 
          onClick={scrollToMenu}
          className="bg-muted-orange hover:bg-muted-orange/90 text-coffee-brown font-semibold px-8 py-6 text-lg"
        >
          Explore Our Menu
        </Button>
      </div>
    </section>
  );
};