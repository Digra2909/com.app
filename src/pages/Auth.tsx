import * as React from 'react';
import { Mail, Lock, User, Github, Chrome } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

export function Auth({ mode = 'login' }: { mode?: 'login' | 'signup' }) {
  const navigate = useNavigate();
  const [password, setPassword] = React.useState('');

  const getPasswordStrength = (pw: string) => {
    if (!pw) return 0;
    let strength = 0;
    if (pw.length > 8) strength += 25;
    if (/[A-Z]/.test(pw)) strength += 25;
    if (/[0-9]/.test(pw)) strength += 25;
    if (/[^A-Za-z0-9]/.test(pw)) strength += 25;
    return strength;
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(mode === 'login' ? 'Bienvenue !' : 'Compte créé !');
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-slate-100">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold">{mode === 'login' ? 'Connexion' : 'Inscription'}</CardTitle>
          <p className="text-sm text-slate-500">{mode === 'login' ? 'Ravi de vous revoir' : 'Rejoignez-nous'}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && <Input placeholder="Nom complet" required />}
            <Input type="email" placeholder="Email" required />
            <div className="space-y-2">
              <Input type="password" placeholder="Mot de passe" required value={password} onChange={(e) => setPassword(e.target.value)} />
              {mode === 'signup' && (
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={cn("h-full transition-all duration-500", strength < 50 ? "bg-red-500" : strength < 100 ? "bg-amber-500" : "bg-green-500")} style={{ width: `${strength}%` }} />
                </div>
              )}
            </div>
            <Button type="submit" className="w-full">Continuer</Button>
          </form>
          <div className="text-center text-sm text-slate-600">
            {mode === 'login' ? (
              <>Pas de compte ? <Link to="/signup" className="text-indigo-600 font-semibold">S'inscrire</Link></>
            ) : (
              <>Déjà un compte ? <Link to="/login" className="text-indigo-600 font-semibold">Se connecter</Link></>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}