import { Github, Twitter, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-center md:text-left">
          <div className="space-y-4">
            <Link to="/" className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <span className="font-bold text-white text-xl tracking-tight">SecondLife</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              La plateforme de référence pour donner une seconde vie à vos objets. 
              Achetez et vendez en toute confiance.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Acheter</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalog" className="hover:underline">Tous les articles</Link></li>
              <li><Link to="/catalog?cat=mode" className="hover:underline">Mode</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Vendre</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/sell" className="hover:underline">Commencer à vendre</Link></li>
              <li><Link to="/guides" className="hover:underline">Guides de vente</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/help" className="hover:underline">Centre d'aide</Link></li>
              <li><Link to="/contact" className="hover:underline">Nous contacter</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 SecondLife Inc. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}