import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, Info } from 'lucide-react';
import { Product } from '../../types/index';
import { useStore } from '../../store/useStore';
import { toast } from 'sonner';
import { cn } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export const ProductCard = ({ product, onClick }: ProductCardProps) => {
  const { addToCart } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    toast.success(`${product.title} ajouté au panier`);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className={cn(
            "w-full h-full object-cover transition-transform duration-700",
            isHovered ? "scale-110" : "scale-100"
          )}
        />
        
        {product.newArrival && (
          <span className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
            NOUVEAU
          </span>
        )}

        {product.popular && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
            POPULAIRE
          </span>
        )}

        <button 
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 hover:bg-white transition-all shadow-sm"
          onClick={(e) => {
            e.stopPropagation();
            toast.info("Ajouté aux favoris");
          }}
        >
          <Heart size={18} />
        </button>

        <div className={cn(
          "absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 flex justify-center gap-2",
          isHovered ? "opacity-100" : "opacity-0"
        )}>
           <button 
            className="p-3 bg-white rounded-full text-slate-800 hover:bg-primary hover:text-white transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onClick(product);
            }}
          >
            <Info size={20} />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{product.category}</span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-bold">{product.seller.rating}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-slate-800 mb-1 line-clamp-1">{product.title}</h3>
        <p className="text-slate-500 text-xs line-clamp-2 mb-4 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-black text-primary">{product.price}€</span>
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={cn(
              "px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2",
              isAdding 
                ? "bg-emerald-500 text-white" 
                : "bg-slate-900 text-white hover:bg-primary"
            )}
          >
            {isAdding ? "Ajouté !" : (
              <>
                <ShoppingCart size={16} />
                Ajouter
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};