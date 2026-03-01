import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Veste Vintage en Cuir',
    description: 'Une veste en cuir véritable des années 90, en excellent état. Parfaite pour un look rétro.',
    price: 85,
    category: 'Mode',
    condition: 'Très bon état',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-category-fashion-5e80b51b-1772405039621.webp'],
    seller: { id: 's1', name: 'Thomas R.', rating: 4.8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas' },
    createdAt: '2023-10-25',
    isPopular: true
  },
  {
    id: '2',
    title: 'iPhone 13 Pro - 256GB',
    description: 'iPhone 13 Pro bleu alpin. Toujours protégé par une coque et un verre trempé.',
    price: 650,
    category: 'High-Tech',
    condition: 'Neuf',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-category-tech-bd87544a-1772405042046.webp'],
    seller: { id: 's2', name: 'Julie M.', rating: 4.9, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julie' },
    createdAt: '2023-10-26',
    isPopular: true
  },
  {
    id: '3',
    title: 'Vase en Céramique Artisanal',
    description: 'Magnifique vase fait main, design épuré et minimaliste.',
    price: 45,
    category: 'Maison',
    condition: 'Bon état',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-category-home-13a1212c-1772405039534.webp'],
    seller: { id: 's3', name: 'Sophie L.', rating: 4.5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie' },
    createdAt: '2023-10-27',
    isPopular: false
  }
];

export const CATEGORIES = ['Toutes', 'Mode', 'Maison', 'High-Tech', 'Loisirs', 'Autres'];