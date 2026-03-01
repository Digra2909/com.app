export type Category = 'Mode' | 'Maison' | 'Électronique' | 'Loisirs' | 'Véhicules';

export interface Product {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  price: number;
  category: Category;
  condition: 'Neuf' | 'Très bon état' | 'Bon état' | 'Satisfaisant';
  images: string[];
  seller: {
    id: string;
    name: string;
    rating: number;
    avatar: string;
    joinedDate: string;
  };
  createdAt: string;
  popular?: boolean;
  newArrival?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  balance: number;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}