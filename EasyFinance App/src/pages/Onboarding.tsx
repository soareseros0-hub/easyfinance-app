import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';

const Onboarding: React.FC = () => {
  const [step, setStep] = useState(1);
  const [income, setIncome] = useState('');
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleNext = async () => {
    if (step === 1 && !income) {
      setError("Por favor, insira sua renda mensal.");
      return;
    }
    if (step === 3 && !goal) {
      setError("Por favor, selecione seu objetivo financeiro.");
      return;
    }

    if (step < 3) {
      setStep(step + 1);
      setError(null); // Clear error on step change
    } else {
      if (!user) {
        setError("Você precisa estar logado para salvar seu progresso.");
        return;
      }
      
      setLoading(true);
      const { error: upsertError } = await supabase.from('profiles').upsert({
        id: user.id,
        monthly_income: parseFloat(income.replace(',', '.')) || 0,
        financial_goal: goal,
        onboarding_completed: true,
        updated_at: new Date().toISOString()
      });

      if (upsertError) {
        setError(upsertError.message);
        setLoading(false);
      } else {
        navigate('/preparing');
      }
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    setError(null); // Clear error on step change
  };

  return (
    <div className="bg-surface text-on-surface font-inter min-h-screen flex flex-col">
      {/* Progress Header */}
      <header className="w-full max-w-2xl mx-auto pt-12 px-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-primary font-black text-xl tracking-tight">EasyFinance</span>
          <span className="text-on-surface-variant text-sm tracking-wider uppercase font-bold">Passo {step} de 3</span>
        </div>
        <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500" 
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center px-6 py-12">
        {step === 1 && (
          <section className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-10">
              <h1 className="text-primary text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                Quanto você pode economizar por mês?
              </h1>
              <p className="text-on-surface-variant text-lg">Defina um valor inicial para começar sua jornada de controle financeiro.</p>
            </div>
            <div className="relative group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-3xl">R$</span>
              <input 
                autoFocus
                className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-xl py-8 pl-20 pr-8 text-4xl font-black text-primary placeholder:text-on-surface-variant/30 transition-all duration-300" 
                placeholder="0,00" 
                type="text"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
              />
            </div>
            {error && <p className="text-error mt-4 text-center">{error}</p>}
          </section>
        )}

        {step === 2 && (
          <section className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-10 text-center">
              <h1 className="text-primary text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                Qual seu maior problema hoje?
              </h1>
              <p className="text-on-surface-variant text-lg">Entender seu desafio ajuda a personalizar sua jornada.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: 'query_stats', title: 'Não sei para onde meu dinheiro vai', desc: 'Falta de visibilidade nos gastos diários.' },
                { icon: 'trending_down', title: 'Gasto mais do que ganho', desc: 'O saldo fecha no vermelho quase todo mês.' },
                { icon: 'savings', title: 'Quero economizar dinheiro', desc: 'Dificuldade em manter uma reserva financeira.' },
                { icon: 'receipt_long', title: 'Tenho muitas contas para pagar', desc: 'O excesso de boletos está fora de controle.' },
              ].map((opt, i) => (
                <button key={i} onClick={handleNext} className="group relative flex flex-col items-start p-8 bg-surface-container-lowest rounded-xl text-left transition-all hover:bg-primary hover:text-on-primary">
                  <div className="bg-surface-container-low p-4 rounded-xl mb-6 group-hover:bg-on-primary/10 transition-colors">
                    <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-3xl">{opt.icon}</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">{opt.title}</h3>
                  <p className="text-on-surface-variant group-hover:text-on-primary/70">{opt.desc}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-10 text-center">
              <h1 className="text-primary text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                Qual seu objetivo financeiro?
              </h1>
              <p className="text-on-surface-variant text-lg">Defina uma meta clara para sua liberdade financeira.</p>
            </div>
            <div className="flex flex-col gap-4">
              {['Economizar', 'Investir', 'Sair das Dívidas', 'Comprar Casa'].map((g) => (
                <button 
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`h-16 rounded-2xl border-2 font-bold transition-all flex items-center px-6 gap-4 ${
                    goal === g ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant text-on-surface-variant hover:border-outline'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${goal === g ? 'border-primary bg-primary' : 'border-outline'}`}>
                    {goal === g && <span className="material-symbols-outlined text-on-primary text-xs">check</span>}
                  </div>
                  {g}
                </button>
              ))}
            </div>
            {error && <p className="text-error mt-4 text-center">{error}</p>}
          </section>
        )}

        <div className={`mt-12 flex w-full max-w-2xl ${step === 1 ? 'justify-end' : 'justify-between'} items-center`}>
          {step > 1 && (
            <button 
              onClick={handleBack}
              className="h-14 px-8 text-[10px] font-black tracking-widest text-on-surface-variant uppercase hover:text-primary transition-colors"
            >
              Voltar
            </button>
          )}
          <button 
            onClick={handleNext}
            disabled={loading || (step === 1 && !income) || (step === 3 && !goal)}
            className="btn-primary h-14 px-12 relative overflow-hidden"
          >
            <span className={loading ? 'opacity-0' : 'opacity-100'}>
              {step === 3 ? 'Finalizar' : 'Próximo'}
            </span>
            {loading && <div className="absolute inset-0 flex items-center justify-center"><div className="w-5 h-5 border-2 border-on-primary/20 border-t-on-primary rounded-full animate-spin"></div></div>}
            {!loading && step < 3 && <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>}
          </button>
        </div>
      </main>

      <footer className="w-full py-8 text-center text-on-surface-variant/40 text-sm font-bold uppercase tracking-widest">
        Segurança Nível Bancário • Criptografia Ponta-a-Ponta
      </footer>
    </div>
  );
};

export default Onboarding;
