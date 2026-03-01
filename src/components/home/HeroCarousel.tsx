import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const SLIDES = [
  {
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/home-hero-aac205f2-1772404705344.webp',
    title: 'Donnez une seconde vie à vos objets',
    subtitle: 'Achetez et vendez des articles de qualité en toute confiance.',
    cta: 'Parcourir les meubles'
  },
  {
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/fashion-hero-71478572-1772404706012.webp',
    title: 'La mode responsable accessible',
    subtitle: 'Découvrez des pépites vintage et des pièces de créateurs à prix réduit.',
    cta: 'Voir la mode'
  },
  {
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4bfb4e40-258b-41b1-9ef5-95ae4e1ee14d/tech-hero-98de7198-1772404706949.webp',
    title: 'High-tech de seconde main',
    subtitle: 'Le meilleur de la technologie, testé et approuvé par notre communauté.',
    cta: 'Découvrir la tech'
  }
];

export const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-slate-900">
      <AnimatePresence mode='wait'>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={SLIDES[current].image}
            alt={SLIDES[current].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-7xl font-bold text-white mb-6 max-w-4xl"
            >
              {SLIDES[current].title}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl"
            >
              {SLIDES[current].subtitle}
            </motion.p>
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 transition-all"
            >
              {SLIDES[current].cta}
              <ArrowRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={cn(
              "h-2 rounded-full transition-all",
              current === idx ? "bg-white w-8" : "bg-white/40 w-2"
            )}
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-sm hidden md:block"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-sm hidden md:block"
      >
        <ChevronRight size={32} />
      </button>
    </section>
  );
};