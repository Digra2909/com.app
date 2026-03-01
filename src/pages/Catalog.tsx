import * as React from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/marketplace/ProductCard';
import { FilterSidebar } from '../components/marketplace/FilterSidebar';
import { Product } from '../types';

export function Catalog({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  const [selectedCategory, setSelectedCategory] = React.useState('Toutes');
  const [priceMax, setPriceMax] = React.useState(2000);
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === 'Toutes' || p.category === selectedCategory;
    const matchesPrice = p.price <= priceMax;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPrice && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-slate-900">Catalogue</h1>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Chercher..." className="w-full bg-slate-100 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} priceMax={priceMax} onPriceChange={setPriceMax} />
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (<ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />))}
        </div>
      </div>
    </div>
  );
}