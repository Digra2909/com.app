import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, CreditCard, Smartphone, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { toast } from 'sonner';
import { cn } from '../../lib/utils';

export const CartDrawer = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useStore();
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'mobile'>('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setStep('success');
    clearCart();
    toast.success("Commande validée !");
  };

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
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[120] w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b flex items-center justify-between bg-slate-50">
              <h2 className="text-2xl font-black text-slate-900">
                {step === 'cart' ? "Votre Panier" : step === 'checkout' ? "Paiement" : "Félicitations !"}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors shadow-sm">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {step === 'cart' && (
                <div className="p-6 space-y-6">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                        <ShoppingBag size={40} className="text-slate-300" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">Votre panier est vide</h3>
                      <p className="text-slate-500 mb-8 max-w-[200px]">On dirait que vous n'avez pas encore trouvé de trésors.</p>
                      <button 
                        onClick={onClose}
                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
                      >
                        Continuer mes achats
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                          <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-bold text-slate-900 line-clamp-1">{item.product.title}</h4>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <p className="text-sm text-slate-500 mb-3">{item.product.price}€ l'unité</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 bg-slate-100 rounded-lg p-1">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm text-slate-600 hover:text-primary transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-bold text-slate-900 w-4 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm text-slate-600 hover:text-primary transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="font-black text-slate-900">{item.product.price * item.quantity}€</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {step === 'checkout' && (
                <div className="p-6 space-y-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Mode de paiement</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setPaymentMethod('card')}
                        className={cn(
                          "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3",
                          paymentMethod === 'card' ? "border-primary bg-primary/5" : "border-slate-100 bg-slate-50"
                        )}
                      >
                        <CreditCard className={paymentMethod === 'card' ? "text-primary" : "text-slate-400"} />
                        <span className={cn("text-sm font-bold", paymentMethod === 'card' ? "text-primary" : "text-slate-600")}>Carte Bancaire</span>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('mobile')}
                        className={cn(
                          "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3",
                          paymentMethod === 'mobile' ? "border-primary bg-primary/5" : "border-slate-100 bg-slate-50"
                        )}
                      >
                        <Smartphone className={paymentMethod === 'mobile' ? "text-primary" : "text-slate-400"} />
                        <span className={cn("text-sm font-bold", paymentMethod === 'mobile' ? "text-primary" : "text-slate-600")}>Mobile Money</span>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Numéro de carte</label>
                        <input type="text" placeholder="•••• •••• •••• ••••" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expiration</label>
                          <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">CVC</label>
                          <input type="text" placeholder="•••" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Numéro de téléphone</label>
                        <input type="tel" placeholder="+225 •• •• •• •• ••" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none" />
                      </div>
                      <p className="text-xs text-slate-500 bg-slate-100 p-4 rounded-xl italic">
                        Une notification de confirmation sera envoyée sur votre téléphone pour valider la transaction.
                      </p>
                    </div>
                  )}

                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3">
                    <ShieldCheck className="text-emerald-500 mt-1" size={20} />
                    <div>
                      <p className="text-sm font-bold text-emerald-900">Paiement 100% sécurisé</p>
                      <p className="text-xs text-emerald-700">Vos fonds sont conservés jusqu'à la réception de l'article.</p>
                    </div>
                  </div>
                </div>
              )}

              {step === 'success' && (
                <div className="p-12 flex flex-col items-center justify-center text-center h-full">
                  <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                    >
                      <ShieldCheck size={64} className="text-emerald-500" />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4">Commande Réussie !</h3>
                  <p className="text-slate-500 mb-10 leading-relaxed">
                    Merci pour votre achat. Le vendeur a été notifié et prépare l'expédition de vos trésors.
                  </p>
                  <button 
                    onClick={onClose}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold"
                  >
                    Retour à l'accueil
                  </button>
                </div>
              )}
            </div>

            {step !== 'success' && cart.length > 0 && (
              <div className="p-6 border-t bg-slate-50">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Sous-total</span>
                    <span className="font-bold">{subtotal}€</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Frais de livraison</span>
                    <span className="font-bold">{shipping}€</span>
                  </div>
                  <div className="flex justify-between text-xl font-black text-slate-900 pt-3 border-t">
                    <span>Total</span>
                    <span>{total}€</span>
                  </div>
                </div>

                <button
                  onClick={step === 'cart' ? () => setStep('checkout') : handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    step === 'cart' ? "Passer la commande" : "Confirmer le paiement"
                  )}
                </button>
                
                {step === 'checkout' && (
                  <button 
                    onClick={() => setStep('cart')}
                    className="w-full mt-4 text-slate-500 font-bold text-sm hover:text-slate-900 transition-colors"
                  >
                    Retour au panier
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};