import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, LogOut, Menu, X, Bell, PlusCircle, Heart } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';
import { toast } from 'sonner';

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenCart: () => void;
  onOpenProfile: () => void;
}

export const Navbar = ({ onOpenAuth, onOpenCart, onOpenProfile }: NavbarProps) => {
  const { user, logout, searchQuery, setSearchQuery, cart } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
            <span className="bg-primary text-white p-1 rounded-lg">2nd</span>
            <span className={cn("transition-colors", isScrolled ? "text-slate-900" : "text-white")}>Chance</span>
          </a>

          <div className={cn(
            "hidden md:flex items-center rounded-full px-4 py-2 w-96 transition-all",
            isScrolled ? "bg-slate-100" : "bg-white/20 backdrop-blur-md"
          )}>
            <Search size={18} className={isScrolled ? "text-slate-400" : "text-white/70"} />
            <input
              type="text"
              placeholder="Rechercher un article..."
              className={cn(
                "bg-transparent border-none focus:outline-none focus:ring-0 ml-2 w-full text-sm",
                isScrolled ? "text-slate-900 placeholder:text-slate-400" : "text-white placeholder:text-white/70"
              )}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button className={cn("hover:text-primary transition-colors flex items-center gap-2", isScrolled ? "text-slate-600" : "text-white")}>
            <PlusCircle size={20} />
            <span className="font-medium">Vendre</span>
          </button>
          
          <div className="relative cursor-pointer" onClick={onOpenCart}>
            <ShoppingCart size={24} className={cn("transition-colors", isScrolled ? "text-slate-600" : "text-white")} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <button className={cn("transition-colors", isScrolled ? "text-slate-600" : "text-white")}>
                <Bell size={22} />
              </button>
              <div 
                onClick={onOpenProfile}
                className={cn(
                  "flex items-center gap-3 p-1 pr-3 rounded-full cursor-pointer hover:scale-105 transition-all",
                  isScrolled ? "bg-slate-100" : "bg-white/20 backdrop-blur-md"
                )}
              >
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-white" />
                <span className={cn("text-sm font-medium", isScrolled ? "text-slate-800" : "text-white")}>{user.name}</span>
              </div>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className={cn(
                "px-6 py-2 rounded-full font-bold transition-all",
                isScrolled ? "bg-primary text-white hover:bg-primary/90" : "bg-white text-primary hover:bg-slate-50"
              )}
            >
              Connexion
            </button>
          )}
        </div>

        <div className="md:hidden flex items-center gap-4">
          <div className="relative" onClick={onOpenCart}>
            <ShoppingCart size={24} className={isScrolled ? "text-slate-600" : "text-white"} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X size={28} className={isScrolled ? "text-slate-900" : "text-white"} />
            ) : (
              <Menu size={28} className={isScrolled ? "text-slate-900" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white fixed inset-0 top-[60px] z-50 p-6 flex flex-col gap-8 animate-in slide-in-from-right duration-300">
          <div className="flex items-center bg-slate-100 rounded-xl px-4 py-3">
            <Search size={20} className="text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="bg-transparent border-none focus:outline-none focus:ring-0 ml-2 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-col gap-6 text-lg font-medium">
            <button className="flex items-center gap-4 text-slate-700 w-full text-left">
              <PlusCircle size={24} /> Vendre un article
            </button>
            <button className="flex items-center gap-4 text-slate-700 w-full text-left">
              <Heart size={24} /> Mes favoris
            </button>
            <button 
              onClick={() => {
                if (user) onOpenProfile();
                else onOpenAuth();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-4 text-slate-700 w-full text-left"
            >
              <User size={24} /> Mon profil
            </button>
          </div>

          <div className="mt-auto">
            {!user ? (
              <button
                onClick={() => {
                  onOpenAuth();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold"
              >
                Se connecter / S'inscrire
              </button>
            ) : (
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                  toast.success("Déconnecté");
                }}
                className="w-full bg-red-50 text-red-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <LogOut size={20} /> Déconnexion
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};