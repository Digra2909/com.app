import { Product } from '../types/index';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Sofa en cuir vintage',
    description: 'Un magnifique canapé en cuir italien des années 70.',
    fullDescription: 'Ce canapé en cuir vintage est une pièce unique pour votre salon. Le cuir a acquis une superbe patine au fil des années. Très confortable et robuste.',
    price: 850,
    category: 'Maison',
    condition: 'Très bon état',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-sofa-348b9973-1772404706882.webp'],
    seller: {
      id: 's1',
      name: 'Jean D.',
      rating: 4.8,
      avatar: 'https://i.pravatar.cc/150?u=jean',
      joinedDate: 'Mars 2021'
    },
    createdAt: '2024-01-15',
    popular: true
  },
  {
    id: '2',
    title: 'Appareil Photo DSLR Nikon',
    description: 'Parfait pour débuter en photographie.',
    fullDescription: 'Kit complet avec objectif 18-55mm, sacoche de transport et carte SD 64Go. Très peu utilisé, moins de 5000 déclenchements.',
    price: 420,
    category: 'Électronique',
    condition: 'Bon état',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-camera-47757ba2-1772404705883.webp'],
    seller: {
      id: 's2',
      name: 'Marie L.',
      rating: 4.9,
      avatar: 'https://i.pravatar.cc/150?u=marie',
      joinedDate: 'Janvier 2022'
    },
    createdAt: '2024-02-01',
    newArrival: true
  },
  {
    id: '3',
    title: 'Sneakers Limited Edition',
    description: 'Modèle rare, état impeccable.',
    fullDescription: 'Ces sneakers sont devenues des objets de collection. Portées deux fois seulement. Boîte d’origine incluse.',
    price: 280,
    category: 'Mode',
    condition: 'Neuf',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-sneakers-5d9fb832-1772404711364.webp'],
    seller: {
      id: 's3',
      name: 'Kevin B.',
      rating: 4.5,
      avatar: 'https://i.pravatar.cc/150?u=kevin',
      joinedDate: 'Juin 2023'
    },
    createdAt: '2024-02-10',
    popular: true
  },
  {
    id: '4',
    title: 'Montre de Designer',
    description: 'Élégance intemporelle pour toutes occasions.',
    fullDescription: 'Montre automatique avec bracelet en acier inoxydable. Résistante à l’eau jusqu’à 50m. Certificat d’authenticité fourni.',
    price: 1500,
    category: 'Mode',
    condition: 'Très bon état',
    images: ['https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/product-watch-c99d0146-1772404706914.webp'],
    seller: {
      id: 's4',
      name: 'Sophie T.',
      rating: 5.0,
      avatar: 'https://i.pravatar.cc/150?u=sophie',
      joinedDate: 'Décembre 2020'
    },
    createdAt: '2024-02-12',
    newArrival: true
  }
];