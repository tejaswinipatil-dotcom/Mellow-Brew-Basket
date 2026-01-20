export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type MenuCategory = 'coffee' | 'pastries' | 'sandwiches' | 'beverages';

export interface Bill {
  items: CartItem[];
  subtotal: number;
  discount: number;
  discountPercentage: number;
  total: number;
}