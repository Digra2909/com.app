import * as React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, ArrowLeft, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { formatPrice } from '../lib/utils';
import { Product } from '../types';
import { toast } from 'sonner';

export function ProductDetail({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) return <div className="p-20 text-center">Produit non trouvé</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" size="sm" className="mb-8" onClick={() => navigate(-1)}><ArrowLeft className="w-4 h-4 mr-2" /> Retour</Button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-2"><Badge variant="secondary">{product.category}</Badge><Badge variant="outline">{product.condition}</Badge></div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <div className="text-3xl font-bold text-indigo-600 mb-6">{formatPrice(product.price)}</div>
          <div className="p-4 bg-slate-50 rounded-xl mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={product.seller.avatar} alt={product.seller.name} className="w-10 h-10 rounded-full" />
              <div><div className="font-semibold">{product.seller.name}</div><div className="text-xs text-slate-500">{product.seller.rating} ★</div></div>
            </div>
            <Button variant="outline" size="sm">Contacter</Button>
          </div>
          <p className="text-slate-600 mb-8">{product.description}</p>
          <Button className="w-full h-14 text-lg" onClick={() => { onAddToCart(product); toast.success("Ajouté au panier"); }}>Ajouter au panier</Button>
        </div>
      </div>
    </div>
  );
}