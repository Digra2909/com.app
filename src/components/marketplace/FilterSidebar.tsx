import * as React from 'react';
import { Filter } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import { cn } from '../../lib/utils';

export function FilterSidebar({ selectedCategory, onCategoryChange, priceMax, onPriceChange }: any) {
  return (
    <aside className="w-full lg:w-64 flex flex-col gap-6">
      <div>
        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Filter className="w-4 h-4" /> Catégories</h3>
        <div className="flex flex-wrap lg:flex-col gap-1">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => onCategoryChange(cat)} className={cn("px-4 py-2 rounded-lg text-left text-sm transition-all", selectedCategory === cat ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200")}>
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-slate-900 mb-4">Prix max ({priceMax}€)</h3>
        <input type="range" min="0" max="2000" step="50" value={priceMax} onChange={(e) => onPriceChange(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
      </div>
    </aside>
  );
}