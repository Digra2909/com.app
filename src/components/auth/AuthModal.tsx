import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Mail, User, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { toast } from 'sonner';
import { cn } from '../../lib/utils';

export const AuthModal = ({ onClose }: { onClose: () => void }) => {
  const { setUser } = useStore();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const passwordStrength = (pass: string) => {
    if (pass.length === 0) return 0;
    let strength = 0;
    if (pass.length > 8) strength += 25;
    if (/[A-Z]/.test(pass)) strength += 25;
    if (/[0-9]/.test(pass)) strength += 25;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 25;
    return strength;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setUser({
      id: 'u1',
      name: isLogin ? 'Utilisateur Démo' : name,
      email: email,
      avatar: 'https://i.pravatar.cc/150?u=demo',
      balance: 0
    });
    
    toast.success(isLogin ? "Heureux de vous revoir !" : "Compte créé avec succès !");
    setLoading(false);
    onClose();
  };

  const strength = passwordStrength(password);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-slate-900 mb-2">
              {isLogin ? "Connexion" : "Inscription"}
            </h2>
            <p className="text-slate-500">
              {isLogin ? "Accédez à votre compte 2nd Chance" : "Rejoignez notre communauté de vendeurs"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <User size={16} /> Nom complet
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  placeholder="Jean Dupont"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Mail size={16} /> Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                placeholder="votre@email.com"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Lock size={16} /> Mot de passe
                </label>
                {isLogin && (
                  <button type="button" className="text-xs text-primary font-bold hover:underline">Oublié ?</button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {!isLogin && password.length > 0 && (
                <div className="mt-2">
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className={cn(
                        "h-full transition-all duration-500",
                        strength < 50 ? "bg-red-500" : strength < 100 ? "bg-amber-500" : "bg-emerald-500"
                      )}
                      initial={{ width: 0 }}
                      animate={{ width: `${strength}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Force du mot de passe: {strength < 50 ? "Faible" : strength < 100 ? "Moyen" : "Fort"}
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold mt-4 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" /> : (isLogin ? "Se connecter" : "S'inscrire")}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              {isLogin ? "Pas encore de compte ?" : "Déjà membre ?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-primary font-bold hover:underline"
              >
                {isLogin ? "S'inscrire" : "Se connecter"}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};