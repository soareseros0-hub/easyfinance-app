import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import MainHeader from '../components/MainHeader';
import { useAuth } from '../hooks/useAuth';

const Login: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && !authLoading && !loading) {
      navigate('/dashboard');
    }
  }, [user, authLoading, loading, navigate]);

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      });
      if (error) throw error;
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    if (isSignUp) {
      if (password !== confirmPassword) {
        setError('As senhas não coincidem.');
        setLoading(false);
        return;
      }
      if (password.length < 8) {
        setError('A senha deve ter pelo menos 8 caracteres.');
        setLoading(false);
        return;
      }

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            birth_date: birthDate,
          }
        }
      });
      if (error) {
        setError(error.message);
      } else {
        setMessage('Cadastro realizado! Verifique seu e-mail para confirmar a conta.');
      }
      setLoading(false);
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface relative font-inter">
      <MainHeader />
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background radial gradients for depth */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />
        </div>

      <main className="w-full max-w-md z-10 py-12">
        <div className="fluid-ledger-card p-8 md:p-12 relative overflow-hidden">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-on-surface mb-2">
              {isSignUp ? 'Criar sua conta' : 'Bem-vindo de volta'}
            </h2>
            <p className="text-on-surface-variant text-sm font-medium">
              {isSignUp ? 'Comece sua jornada financeira hoje.' : 'Acesse sua jornada financeira personalizada.'}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleAuth}>
            {error && (
              <div className="p-4 bg-error/10 text-error text-xs font-bold rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                {error}
              </div>
            )}
            {message && (
              <div className="p-4 bg-secondary/10 text-secondary text-xs font-bold rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                {message}
              </div>
            )}

            {isSignUp && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black tracking-widest text-on-surface-variant uppercase ml-1" htmlFor="firstName">Nome</label>
                  <input 
                    id="firstName"
                    type="text"
                    required
                    placeholder="João"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="momentum-input h-12 px-4 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black tracking-widest text-on-surface-variant uppercase ml-1" htmlFor="lastName">Sobrenome</label>
                  <input 
                    id="lastName"
                    type="text"
                    required
                    placeholder="Silva"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="momentum-input h-12 px-4 text-sm"
                  />
                </div>
              </div>
            )}

            {isSignUp && (
              <div className="space-y-2">
                <label className="block text-[10px] font-black tracking-widest text-on-surface-variant uppercase ml-1" htmlFor="birthDate">Data de Nascimento</label>
                <input 
                  id="birthDate"
                  type="date"
                  required
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="momentum-input h-12 px-4 text-sm"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-[10px] font-black tracking-widest text-on-surface-variant uppercase ml-1" htmlFor="email">E-mail</label>
              <input 
                id="email"
                type="email"
                required
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="momentum-input h-14 px-5"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="block text-[10px] font-black tracking-widest text-on-surface-variant uppercase" htmlFor="password">Senha</label>
                {!isSignUp && <a className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest" href="#">Esqueci minha senha</a>}
              </div>
              <input 
                id="password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="momentum-input h-14 px-5"
              />
            </div>

            {isSignUp && (
              <div className="space-y-2">
                <label className="block text-[10px] font-black tracking-widest text-on-surface-variant uppercase ml-1" htmlFor="confirmPassword">Confirmar Senha</label>
                <input 
                  id="confirmPassword"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="momentum-input h-14 px-5"
                />
              </div>
            )}

            <button className="w-full btn-primary h-14 relative group overflow-hidden" type="submit" disabled={loading}>
              <span className={loading ? 'opacity-0' : 'opacity-100'}>
                {isSignUp ? 'Criar conta' : 'Entrar'}
              </span>
              {loading && <div className="absolute inset-0 flex items-center justify-center"><div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div></div>}
            </button>
          </form>

          <div className="flex items-center my-8">
            <div className="flex-grow h-px bg-surface-container"></div>
            <span className="px-4 text-[9px] font-black tracking-widest text-outline uppercase">ou continue com</span>
            <div className="flex-grow h-px bg-surface-container"></div>
          </div>

          <button 
            type="button"
            onClick={handleGoogleLogin}
            className="w-full h-14 bg-surface-container-low text-on-surface-variant rounded-full font-bold flex items-center justify-center gap-3 hover:bg-surface-container transition-all border border-outline-variant/10 shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Google
          </button>

          <div className="mt-10 text-center">
            <p className="text-on-surface-variant text-sm mb-4">
              {isSignUp ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}
            </p>
            <button 
              onClick={() => setIsSignUp(!isSignUp)}
              className="w-full btn-secondary h-12 text-sm"
            >
              {isSignUp ? 'Fazer login' : 'Criar conta'}
            </button>
          </div>
        </div>

        <footer className="mt-8 flex justify-center gap-8">
          <a className="text-[11px] font-bold tracking-widest text-outline uppercase hover:text-primary transition-colors" href="#">Políticas</a>
          <a className="text-[11px] font-bold tracking-widest text-outline uppercase hover:text-primary transition-colors" href="#">Privacidade</a>
          <a className="text-[11px] font-bold tracking-widest text-outline uppercase hover:text-primary transition-colors" href="#">Ajuda</a>
        </footer>
      </main>

      {/* Decorative Ornaments */}
      <div className="fixed top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 opacity-10 pointer-events-none hidden lg:block">
        <div className="w-[600px] h-[600px] border border-primary/20 rounded-full flex items-center justify-center">
          <div className="w-[450px] h-[450px] border border-primary/20 rounded-full flex items-center justify-center">
            <div className="w-[300px] h-[300px] border border-primary/20 rounded-full"></div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Login;
