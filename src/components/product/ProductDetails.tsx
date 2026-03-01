import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, MessageSquare, ShieldCheck, Truck, Star, Heart } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../store/useStore';
import { toast } from 'sonner';
import { cn } from '../../lib/utils';

interface ProductDetailsProps {
  product: Product;
  onClose: () => void;
}

export const ProductDetails = ({ product, onClose }: ProductDetailsProps) => {
  const { addToCart } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Produit ajouté au panier");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
    >
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div
        layoutId={`product-${product.id}`}
        className="relative bg-white w-full max-w-6xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-800 hover:bg-white transition-all shadow-md"
        >
          <X size={24} />
        </button>

        <div className="md:w-1/2 h-[40vh] md:h-auto relative bg-slate-100">
          <img
            src={product.images[selectedImage]}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          
          {product.images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "w-16 h-16 rounded-lg overflow-hidden border-2 transition-all",
                    selectedImage === idx ? "border-primary" : "border-white"
                  )}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="md:w-1/2 p-6 md:p-12 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
              {product.category}
            </span>
            <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold">
              État: {product.condition}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">{product.title}</h1>
          
          <div className="flex items-center gap-4 mb-8">
            <span className="text-4xl font-black text-primary">{product.price}€</span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star size={20} fill="currentColor" />
              <span className="font-bold text-lg">{product.seller.rating}</span>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed mb-10 text-lg">
            {product.fullDescription || product.description}
          </p>

          <div className="bg-slate-50 p-6 rounded-2xl mb-10">
            <div className="flex items-center gap-4 mb-4">
              <img src={product.seller.avatar} alt={product.seller.name} className="w-12 h-12 rounded-full border-2 border-white" />
              <div>
                <p className="font-bold text-slate-900">{product.seller.name}</p>
                <p className="text-xs text-slate-500">Membre depuis {product.seller.joinedDate}</p>
              </div>
              <button className="ml-auto text-primary font-bold text-sm hover:underline">Voir le profil</button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck size={16} className="text-emerald-500" />
                Achat sécurisé
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Truck size={16} className="text-blue-500" />
                Livraison disponible
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform active:scale-95"
            >
              <ShoppingCart size={22} />
              Ajouter au panier
            </button>
            <button className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform active:scale-95">
              <MessageSquare size={22} />
              Contacter le vendeur
            </button>
            <button className="p-4 bg-slate-100 text-slate-400 rounded-xl hover:text-red-500 hover:bg-red-50 transition-colors">
              <Heart size={24} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};