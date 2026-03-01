import * as React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Profile } from './pages/Profile';
import { Cart } from './pages/Cart';
import { Auth } from './pages/Auth';
import { Product, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { product, quantity: 1 }];
    });
    toast.success("Ajouté au panier");
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCartItems(prev => prev.map(item => item.product.id === id ? { ...item, quantity } : item));
  };

  const removeCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== id));
    toast.error("Retiré du panier");
  };

  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Header cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/catalog" element={<Catalog onAddToCart={handleAddToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/signup" element={<Auth mode="signup" />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<Cart items={cartItems} onUpdateQuantity={updateQuantity} onRemove={removeCartItem} onClear={() => setCartItems([])} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </div>
    </Router>
  );
}