import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Search, FilterX } from 'lucide-react';
import { Product, Category } from '../../types';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '../../data/mock';
import { cn } from '../../lib/utils';

const CATEGORIES: Category[] = ['Mode', 'Maison', 'Électronique', 'Loisirs', 'Véhicules'];

export const Catalogue = ({ onProductClick }: { onProductClick: (p: Product) => void }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'Tous'>('Tous');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [priceRange, setPriceRange] = useState(5000);
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'Tous' || p.category === activeCategory;
      const matchesPrice = p.price <= priceRange;
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                           p.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [activeCategory, sortBy, priceRange, search]);

  return (
    <section className="py-20 container mx-auto px-4" id="catalogue">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">Notre Catalogue</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory('Tous')}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                activeCategory === 'Tous' ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              Tous
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold transition-all",
                  activeCategory === cat ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative group flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input
              type="text"
              placeholder="Filtre rapide..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2 px-3 border-r border-slate-200">
              <SlidersHorizontal size={18} className="text-slate-400" />
              <input
                type="range"
                min="0"
                max="5000"
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-24 accent-primary"
              />
              <span className="text-xs font-bold text-slate-600 w-12">{priceRange}€</span>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-sm font-bold text-slate-600 focus:outline-none px-3 py-1 cursor-pointer"
            >
              <option value="newest">Plus récents</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={onProductClick}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="py-20 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <FilterX size={32} className="text-slate-300" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Aucun article trouvé</h3>
          <p className="text-slate-500 max-w-md">Nous n'avons trouvé aucun résultat correspondant à vos critères de recherche. Essayez de modifier vos filtres.</p>
          <button 
            onClick={() => {
              setActiveCategory('Tous');
              setPriceRange(5000);
              setSearch('');
            }}
            className="mt-8 text-primary font-bold hover:underline"
          >
            Réinitialiser tous les filtres
          </button>
        </div>
      )}
    </section>
  );
};