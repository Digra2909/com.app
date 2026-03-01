import React from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, ShoppingBag, List, LogOut, ChevronRight, Package, CreditCard, Bell } from 'lucide-react';
import { PRODUCTS } from '@/data/mock';

export const ProfilePage = () => {
  const { user, logout } = useStore();

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Veuillez vous connecter</h3>
        <Button onClick={() => window.location.href = '/'}>Retour à l'accueil</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-4">
            <Card>
              <CardContent className="p-6 text-center">
                <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-primary/10" />
                <h3 className="font-bold text-slate-900">{user.name}</h3>
                <p className="text-xs text-slate-500 mb-6">Membre Premium</p>
                <Button variant="outline" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" /> Déconnexion
                </Button>
              </CardContent>
            </Card>

            <nav className="space-y-1">
              {[
                { label: 'Mon Profil', icon: User, active: true },
                { label: 'Mes Achats', icon: ShoppingBag },
                { label: 'Mes Annonces', icon: List },
              ].map((item) => (
                <Button 
                  key={item.label} 
                  variant={item.active ? "default" : "ghost"} 
                  className="w-full justify-start font-bold"
                >
                  <item.icon className="mr-2 h-4 w-4" /> {item.label}
                </Button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase">Nom complet</span>
                  <div className="p-3 bg-slate-50 rounded-lg border font-medium">{user.name}</div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase">Email</span>
                  <div className="p-3 bg-slate-50 rounded-lg border font-medium">{user.email}</div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="hover:border-primary transition-colors cursor-pointer group">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                      <Bell size={20} />
                    </div>
                    <span className="font-bold text-sm text-slate-700">Notifications</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-primary" />
                </CardContent>
              </Card>
              <Card className="hover:border-primary transition-colors cursor-pointer group">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
                      <CreditCard size={20} />
                    </div>
                    <span className="font-bold text-sm text-slate-700">Paiement</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-primary" />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Dernières commandes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center">
                      <Package className="text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-sm text-slate-900">#ORD-8273{i}</h4>
                        <Badge variant="outline" className="text-emerald-500 bg-emerald-50">Livré</Badge>
                      </div>
                      <p className="text-xs text-slate-500">2 articles • 120.00€ • 12 Janv. 2024</p>
                    </div>
                    <ChevronRight size={20} className="text-slate-300" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;