import { useState } from 'react';
import { MenuItem, MenuCategory } from '@/types/cafe';
import { menuItems, categoryNames } from '@/data/menuData';
import { MenuCard } from './MenuCard';
import { Button } from '@/components/ui/button';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export const MenuSection = ({ onAddToCart }: MenuSectionProps) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'all'>('all');

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const categories: (MenuCategory | 'all')[] = ['all', 'coffee', 'pastries', 'sandwiches', 'beverages'];

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Menu</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully crafted selection of premium coffee, fresh pastries, and delicious meals
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`${
                selectedCategory === category 
                  ? 'bg-coffee-brown hover:bg-coffee-brown/90 text-cream' 
                  : 'border-coffee-brown text-coffee-brown hover:bg-coffee-brown hover:text-cream'
              }`}
            >
              {category === 'all' ? 'All Items' : categoryNames[category]}
            </Button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <MenuCard 
              key={item.id} 
              item={item} 
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};