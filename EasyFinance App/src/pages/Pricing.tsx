import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const plansData = [
  {
    name: 'Basic',
    monthlyPrice: 12.90,
    description: 'Ideal para quem está começando a controlar as finanças.',
    cta: 'Assinar Basic',
    highlight: false,
    discount: 0.15,
    features: [
      { text: 'Ledger Pessoal completo', included: true },
      { text: '3 Metas Financeiras', included: true },
      { text: 'Limites por categoria', included: true },
      { text: 'Relatórios simples', included: true },
      { text: 'Dashboard básico', included: true },
      { text: 'Alertas básicos', included: true },
      { text: 'Chat com IA', included: false },
      { text: 'Metas ilimitadas', included: false },
      { text: 'Relatório PDF mensal', included: false },
      { text: 'Previsão com IA', included: false },
    ]
  },
  {
    name: 'Pro',
    monthlyPrice: 27.90,
    description: 'Para quem quer análise inteligente e mais recursos.',
    cta: 'Assinar Pro',
    highlight: false,
    discount: 0.20,
    features: [
      { text: 'Ledger Pessoal completo', included: true },
      { text: 'Metas Ilimitadas', included: true },
      { text: 'Limites por categoria', included: true },
      { text: 'Relatórios avançados', included: true },
      { text: 'Dashboard completo', included: true },
      { text: 'Alertas Inteligentes de IA', included: true },
      { text: 'Chat com IA Assistant', included: true },
      { text: 'Dicas personalizadas de economia', included: true },
      { text: 'Relatório PDF mensal', included: false },
      { text: 'Previsão com IA', included: false },
    ]
  },
  {
    name: 'Premium',
    monthlyPrice: 47.90,
    description: 'O pacote completo para controle total das finanças.',
    cta: 'Assinar Premium',
    highlight: true,
    discount: 0.37,
    features: [
      { text: 'Ledger Pessoal completo', included: true },
      { text: 'Metas Ilimitadas', included: true },
      { text: 'Limites por categoria', included: true },
      { text: 'Relatórios avançados', included: true },
      { text: 'Dashboard completo', included: true },
      { text: 'Alertas Inteligentes de IA', included: true },
      { text: 'Chat com IA Assistant', included: true },
      { text: 'Dicas personalizadas de economia', included: true },
      { text: 'Relatório PDF mensal completo', included: true },
      { text: 'Previsão financeira com IA', included: true },
      { text: 'Suporte prioritário', included: true },
    ]
  }
];

const CheckIcon = () => (
  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
);

const XIcon = () => (
  <span className="material-symbols-outlined text-outline/30" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
);

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const formatPrice = (price: number) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const getPrice = (plan: typeof plansData[0]) => {
    if (isAnnual) {
      const annualPrice = plan.monthlyPrice * 12 * (1 - plan.discount);
      return formatPrice(annualPrice);
    }
    return formatPrice(plan.monthlyPrice);
  };

  const getAnnualSavings = (plan: typeof plansData[0]) => {
    const monthlyTotal = plan.monthlyPrice * 12;
    const annualTotal = monthlyTotal * (1 - plan.discount);
    return monthlyTotal - annualTotal;
  };

  const getPeriod = () => isAnnual ? '/ano (cobrado anualmente)' : '/mês';

  return (
    <div className="min-h-screen bg-surface font-inter flex flex-col">
      <Navbar />

      <section className="py-20 px-6 flex-1 max-w-5xl mx-auto w-full flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-primary text-center mb-4">Escolha seu plano</h1>
        <p className="text-on-surface-variant text-lg text-center max-w-xl mb-8">Transparência total. Comece quando quiser, cancele quando preferir.</p>
        
        <div className="flex items-center gap-4 mb-12 bg-surface-container-low p-2 rounded-full">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${!isAnnual ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Mensal
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${isAnnual ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Anual
            <span className="bg-secondary text-primary text-xs px-2 py-0.5 rounded-full">Economize até 37%</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full overflow-hidden">
          {plansData.map((plan) => (
            <div 
              key={plan.name}
              className={`p-6 md:p-8 rounded-[40px] shadow-sm flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-md ${
                plan.highlight
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-lowest border border-outline-variant/10'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-0 w-full bg-secondary text-primary font-bold text-xs text-center py-2 uppercase tracking-widest">
                  Mais Vendido
                </div>
              )}
              
              <div className={plan.highlight ? 'mt-2' : ''}>
                <h2 className={`text-2xl font-black ${plan.highlight ? 'text-on-primary' : 'text-primary'}`}>{plan.name}</h2>
                <div className="flex items-baseline gap-1 mt-4 flex-wrap">
                  <span className={`text-2xl sm:text-3xl md:text-4xl font-black ${plan.highlight ? 'text-on-primary' : 'text-primary'} leading-tight`}>{getPrice(plan)}</span>
                  <span className={`text-xs sm:text-sm font-medium ${plan.highlight ? 'text-on-primary/70' : 'text-on-surface-variant'}`}>{getPeriod()}</span>
                </div>
                {isAnnual && (
                  <p className="text-sm text-secondary font-medium mt-1">
                    {Math.round(plan.discount * 100)}% OFF - Economize {formatPrice(getAnnualSavings(plan))} por ano
                  </p>
                )}
                <p className={`text-sm mt-3 mb-6 ${plan.highlight ? 'text-on-primary/70' : 'text-on-surface-variant'}`}>{plan.description}</p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    {feature.included ? (
                      <CheckIcon />
                    ) : (
                      <XIcon />
                    )}
                    <span className={`text-sm font-medium ${
                      feature.included
                        ? (plan.highlight ? 'text-on-primary' : 'text-on-surface')
                        : (plan.highlight ? 'text-on-primary/40' : 'text-on-surface-variant/50')
                    }`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/login" 
                className={`w-full text-center py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-all ${
                  plan.highlight 
                    ? 'bg-secondary text-primary hover:brightness-110' 
                    : 'bg-surface-container text-primary hover:bg-surface-container-high'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default Pricing;
