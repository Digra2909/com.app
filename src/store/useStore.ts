import { create } from 'zustand';
import { Product, User, CartItem } from '../types/index';

interface AppState {
  user: User | null;
  cart: CartItem[];
  isAuthenticated: boolean;
  searchQuery: string;
  setUser: (user: User | null) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setSearchQuery: (query: string) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  cart: [],
  isAuthenticated: false,
  searchQuery: '',
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
      return {
        cart: state.cart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    }
    return { cart: [...state.cart, { id: product.id, product, quantity: 1 }] };
  }),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.id !== productId)
  })),
  updateQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map(item => 
      item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
    )
  })),
  clearCart: () => set({ cart: [] }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  logout: () => set({ user: null, isAuthenticated: false, cart: [] }),
}));