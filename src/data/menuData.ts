import { MenuItem } from '@/types/cafe';

// Import food images
import espressoImg from '@/assets/food/espresso.jpg';
import cappuccinoImg from '@/assets/food/cappuccino.jpg';
import latteImg from '@/assets/food/latte.jpg';
import americanoImg from '@/assets/food/americano.jpg';
import croissantImg from '@/assets/food/croissant.jpg';
import muffinImg from '@/assets/food/muffin.jpg';
import danishImg from '@/assets/food/danish.jpg';
import clubSandwichImg from '@/assets/food/club-sandwich.jpg';
import grilledCheeseImg from '@/assets/food/grilled-cheese.jpg';
import veggieWrapImg from '@/assets/food/veggie-wrap.jpg';
import orangeJuiceImg from '@/assets/food/orange-juice.jpg';
import icedTeaImg from '@/assets/food/iced-tea.jpg';
import smoothieImg from '@/assets/food/smoothie.jpg';
export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: 'espresso',
    name: 'Espresso',
    description: 'Rich and bold single shot of premium coffee',
    price: 45,
    category: 'coffee',
    image: espressoImg
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Perfectly balanced coffee with steamed milk and foam',
    price: 85,
    category: 'coffee',
    image: cappuccinoImg
  },
  {
    id: 'latte',
    name: 'Caffe Latte',
    description: 'Smooth espresso with steamed milk and light foam',
    price: 95,
    category: 'coffee',
    image: latteImg
  },
  {
    id: 'americano',
    name: 'Americano',
    description: 'Espresso with hot water for a classic coffee experience',
    price: 65,
    category: 'coffee',
    image: americanoImg
  },

  // Pastries
  {
    id: 'croissant',
    name: 'Butter Croissant',
    description: 'Flaky, buttery pastry baked fresh daily',
    price: 55,
    category: 'pastries',
    image: croissantImg
  },
  {
    id: 'muffin',
    name: 'Blueberry Muffin',
    description: 'Moist muffin with fresh blueberries',
    price: 75,
    category: 'pastries',
    image: muffinImg
  },
  {
    id: 'danish',
    name: 'Cheese Danish',
    description: 'Sweet pastry with creamy cheese filling',
    price: 85,
    category: 'pastries',
    image: danishImg
  },

  // Sandwiches
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    description: 'Triple-layered sandwich with chicken, bacon, and vegetables',
    price: 185,
    category: 'sandwiches',
    image: clubSandwichImg
  },
  {
    id: 'grilled-cheese',
    name: 'Grilled Cheese',
    description: 'Classic grilled cheese with premium cheddar',
    price: 125,
    category: 'sandwiches',
    image: grilledCheeseImg
  },
  {
    id: 'veggie-wrap',
    name: 'Veggie Wrap',
    description: 'Fresh vegetables with hummus in a spinach tortilla',
    price: 145,
    category: 'sandwiches',
    image: veggieWrapImg
  },

  // Beverages
  {
    id: 'fresh-juice',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 65,
    category: 'beverages',
    image: orangeJuiceImg
  },
  {
    id: 'iced-tea',
    name: 'Iced Tea',
    description: 'Refreshing iced tea with lemon',
    price: 45,
    category: 'beverages',
    image: icedTeaImg
  },
  {
    id: 'smoothie',
    name: 'Berry Smoothie',
    description: 'Mixed berry smoothie with yogurt',
    price: 95,
    category: 'beverages',
    image: smoothieImg
  }
];

export const categoryNames = {
  coffee: 'Coffee',
  pastries: 'Pastries',
  sandwiches: 'Sandwiches',
  beverages: 'Beverages'
};