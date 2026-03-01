import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, ShoppingBag, List, Settings, LogOut, ChevronRight, Package, CreditCard, Bell } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { toast } from 'sonner';
import { cn } from '../../lib/utils';

export const ProfileModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { user, logout } = useStore();
  const [activeTab, setActiveTab] = useState<'info' | 'orders' | 'listings'>('info');

  if (!user) return null;

  const tabs = [
    { id: 'info', label: 'Profil', icon: User },
    { id: 'orders', label: 'Achats', icon: ShoppingBag },
    { id: 'listings', label: 'Annonces', icon: List },
  ] as const;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[120] w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
          >
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-slate-50 border-r border-slate-100 p-6 flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full ring-4 ring-white shadow-sm" />
                <div>
                  <h3 className="font-bold text-slate-900 line-clamp-1">{user.name}</h3>
                  <p className="text-xs text-slate-500">Membre Premium</p>
                </div>
              </div>

              <nav className="space-y-1 flex-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                      activeTab === tab.id 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "text-slate-600 hover:bg-white hover:text-primary"
                    )}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                  </button>
                ))}
              </nav>

              <div className="pt-6 border-t border-slate-200 mt-6">
                <button 
                  onClick={() => {
                    logout();
                    onClose();
                    toast.success("Déconnecté");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all"
                >
                  <LogOut size={18} />
                  Déconnexion
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col min-h-0">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                {activeTab === 'info' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Nom complet</label>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 font-medium">{user.name}</div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 font-medium">{user.email}</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-slate-900">Paramètres rapides</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-primary hover:shadow-md transition-all group">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                              <Bell size={20} />
                            </div>
                            <span className="font-bold text-sm text-slate-700">Notifications</span>
                          </div>
                          <ChevronRight size={16} className="text-slate-300 group-hover:text-primary" />
                        </button>
                        <button className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-primary hover:shadow-md transition-all group">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
                              <CreditCard size={20} />
                            </div>
                            <span className="font-bold text-sm text-slate-700">Paiement</span>
                          </div>
                          <ChevronRight size={16} className="text-slate-300 group-hover:text-primary" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="w-16 h-16 bg-slate-200 rounded-xl overflow-hidden flex-shrink-0">
                           <div className="w-full h-full flex items-center justify-center bg-slate-100">
                             <Package className="text-slate-300" />
                           </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-bold text-sm text-slate-900">Commande #ORD-8273{i}</h4>
                            <span className="text-xs font-bold text-emerald-500 px-2 py-1 bg-emerald-50 rounded-full">Livré</span>
                          </div>
                          <p className="text-xs text-slate-500">2 articles • 120.00€ • 12 Janv. 2024</p>
                        </div>
                        <button className="p-2 text-primary hover:bg-white rounded-lg transition-colors shadow-sm">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'listings' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                        <List size={32} className="text-slate-200" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-2">Aucune annonce active</h3>
                      <p className="text-sm text-slate-500 max-w-[240px] mb-8">Commencez à vendre vos objets inutilisés dès maintenant !</p>
                      <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20">
                        Créer une annonce
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};