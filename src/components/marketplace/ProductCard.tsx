import * as React from 'react';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../../types';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { formatPrice, cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function ProductCard({ product, onAddToCart }: { product: Product, onAddToCart: (p: Product) => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <Card className="group relative h-full flex flex-col transition-all hover:shadow-lg">
        <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-slate-100">
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
          <Badge className="absolute top-2 left-2 bg-white/90 text-slate-900 border-none backdrop-blur-md">{product.condition}</Badge>
        </Link>
        <CardContent className="flex-1 flex flex-col p-4">
          <Link to={`/product/${product.id}`} className="block mb-1">
            <h3 className="font-semibold text-slate-800 line-clamp-1 hover:text-indigo-600 transition-colors">{product.title}</h3>
          </Link>
          <div className="flex items-center justify-between mt-auto pt-4">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</span>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-[10px] text-slate-500">{product.seller.rating}</span>
              </div>
            </div>
            <Button size="sm" variant="secondary" className="rounded-full w-9 h-9 p-0 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white" onClick={(e) => { e.preventDefault(); onAddToCart(product); }}>
              <ShoppingBag className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}