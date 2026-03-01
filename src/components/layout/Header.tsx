import * as React from 'react';
import { Search, ShoppingCart, User, Menu, X, Heart, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { cn } from '../../lib/utils';

export function Header({ cartCount }: { cartCount: number }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <span className="text-white font-bold text-xl">2</span>
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">SecondLife</span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-xl relative">
          <div className="w-full flex items-center bg-slate-100 rounded-full px-4 py-2">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="Rechercher un article..."
              className="bg-transparent border-none focus:outline-none w-full text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/cart">
            <div className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="w-5 h-5 text-slate-600" />
              </Button>
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-indigo-600 border-2 border-white">
                  {cartCount}
                </Badge>
              )}
            </div>
          </Link>

          <Link to="/profile" className="hidden sm:block">
            <Button variant="ghost" size="sm" className="gap-2">
              <User className="w-4 h-4" />
              <span>Mon Compte</span>
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>
    </header>
  );
}