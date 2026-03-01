import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, TrendingUp, Sparkles, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/marketplace/ProductCard';
import { Product } from '../types';
import { Link } from 'react-router-dom';

const HERO_SLIDES = [
  { title: "Donnez une seconde vie à vos objets", description: "Achetez et vendez des articles de seconde main en toute simplicité.", image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/hero-banner-1-b733c284-1772405039971.webp", link: "/catalog" },
  { title: "Videz vos placards, remplissez votre portefeuille", description: "Vendez vos vêtements, high-tech et meubles en quelques clics.", image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/hero-banner-2-7d6dd337-1772405041480.webp", link: "/catalog" }
];

export function Home({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const popularProducts = PRODUCTS.filter(p => p.isPopular);

  return (
    <div className="flex flex-col gap-12 pb-20">
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={currentSlide} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0">
            <img src={HERO_SLIDES[currentSlide].image} alt={HERO_SLIDES[currentSlide].title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 flex items-center">
              <div className="container mx-auto px-4 text-white max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{HERO_SLIDES[currentSlide].title}</h1>
                <p className="text-lg md:text-xl text-slate-200 mb-8">{HERO_SLIDES[currentSlide].description}</p>
                <Link to={HERO_SLIDES[currentSlide].link}><Button size="lg">Explorer le catalogue</Button></Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button variant="outline" size="icon" className="rounded-full bg-white/20 text-white" onClick={() => setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length)}><ChevronRight className="w-4 h-4" /></Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2"><TrendingUp className="w-6 h-6 text-indigo-600" /> Articles Populaires</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.map((product) => (<ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />))}
        </div>
      </section>
    </div>
  );
}