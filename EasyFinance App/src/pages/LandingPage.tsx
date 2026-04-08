import React from 'react';
import MainHeader from '../components/MainHeader';
import Hero from '../components/Hero';
import BentoGrid from '../components/BentoGrid';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

// SEÇÃO DE IDENTIFICAÇÃO
const IdentificationSection: React.FC = () => (
  <section className="py-16 md:py-24 bg-surface text-center px-4 md:px-6">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl lg:text-5xl font-extrabold text-primary mb-8 md:mb-12">
        Se isso acontece com você, o problema não é falta de dinheiro
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-left max-w-2xl mx-auto">
        {[
          'Seu dinheiro acaba antes do fim do mês',
          'Você não sabe para onde ele foi',
          'Você tenta economizar, mas nunca sobra nada',
          'Você evita olhar sua conta'
        ].map((item, idx) => (
          <div key={idx} className="flex items-start gap-3 md:gap-4 bg-surface-container-low p-4 md:p-6 rounded-2xl shadow-sm border border-outline-variant/10 transition-colors">
            <span className="material-symbols-outlined text-secondary bg-secondary/10 p-1.5 md:p-2 rounded-full text-sm md:text-base">cancel</span>
            <span className="text-sm md:text-xl font-medium text-on-surface mt-0.5 md:mt-1">{item}</span>
          </div>
        ))}
      </div>
      <div className="mt-10 md:mt-16 inline-block bg-primary-container text-on-primary-container px-6 md:px-8 py-4 md:py-5 rounded-2xl font-bold text-base md:text-2xl">
        O problema não é quanto você ganha — <span className="underline decoration-primary/50">é a falta de controle.</span>
      </div>
    </div>
  </section>
);

// SEÇÃO COMO FUNCIONA
const HowItWorks: React.FC = () => (
  <section className="py-16 md:py-24 bg-surface-container-low px-4 md:px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl md:text-3xl lg:text-5xl font-extrabold text-center mb-10 md:mb-20 text-on-surface">Veja como é <span className="text-primary">simples</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
        {/* Connector Line (visible on desktop) */}
        <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-1 bg-outline/20 z-0"></div>
        
        {[
          { step: '1', title: 'Registre seus gastos em segundos', icon: 'speed' },
          { step: '2', title: 'Veja exatamente para onde seu dinheiro está indo', icon: 'visibility' },
          { step: '3', title: 'Receba alertas antes de entrar no prejuízo', icon: 'warning' },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center text-center relative z-10">
            <div className="w-24 h-24 bg-surface-container-lowest shadow-xl shadow-primary/10 rounded-full flex items-center justify-center mb-8 relative border-4 border-surface-container-low">
              <span className="material-symbols-outlined text-5xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary text-on-primary font-black rounded-full flex items-center justify-center text-xl shadow-lg">{item.step}</div>
            </div>
            <h3 className="text-2xl font-bold text-on-surface px-4">{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// SEÇÃO IA
const AISection: React.FC = () => (
  <section className="py-32 bg-primary text-on-primary px-6 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-on-primary/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-primary/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>

    <div className="max-w-6xl mx-auto flex flex-col items-center text-center z-10 relative">
      <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-on-primary/20 text-primary rounded-full mb-8 relative overflow-hidden shadow-lg">
        <span className="material-symbols-outlined text-sm">robot_2</span>
        <span className="text-xs font-black uppercase tracking-widest">Inteligência Artificial Exclusiva</span>
      </div>
      <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 max-w-3xl leading-tight">Uma IA analisa seu dinheiro por você</h2>
      <p className="text-xl text-on-primary/80 max-w-2xl mb-16">Dependendo do seu plano, você tem acesso a diferentes níveis de análise inteligente.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
        {[
          {
            plan: 'Basic',
            price: 'R$ 12,90',
            color: 'bg-on-primary/10',
            textColor: 'text-on-primary',
            icon: 'smart_toy',
            features: [
              'Alertas quando atingir 80% do limite',
              'Visão geral da saúde financeira'
            ]
          },
          {
            plan: 'Pro',
            price: 'R$ 27,90',
            color: 'bg-secondary/90',
            textColor: 'text-on-primary',
            icon: 'psychology',
            features: [
              'Chat com IA Assistant',
              'Dicas personalizadas de economia',
              'Análise de padrões de gasto'
            ]
          },
          {
            plan: 'Premium',
            price: 'R$ 47,90',
            color: 'bg-on-primary/20',
            textColor: 'text-on-primary',
            icon: 'auto_awesome',
            features: [
              'Previsão financeira com IA',
              'Relatório PDF mensal completo',
              'Suporte prioritário'
            ]
          },
        ].map((item, idx) => (
          <div key={idx} className={`${item.color} ${item.textColor} p-8 rounded-3xl relative shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-transform duration-300`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-black uppercase tracking-widest">{item.plan}</span>
              <span className="material-symbols-outlined text-3xl">{item.icon}</span>
            </div>
            <p className={`text-2xl font-black mb-6 ${item.textColor}`}>{item.price}<span className="text-sm font-medium opacity-70">/mês</span></p>
            <ul className="space-y-3">
              {item.features.map((feat, fidx) => (
                <li key={fidx} className="flex items-start gap-2 text-sm font-medium">
                  <span className="material-symbols-outlined text-sm mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// PROVA SOCIAL
const Testimonials: React.FC = () => (
  <section className="py-24 bg-surface px-6 relative">
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-4xl lg:text-5xl font-extrabold text-on-surface mb-16">Histórias reais de quem parou de perder</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
        <div className="bg-surface-container-lowest p-12 rounded-3xl text-left shadow-lg border border-outline-variant/10 hover:shadow-xl transition-shadow">
          <div className="flex text-secondary mb-6 gap-1">
            {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
          </div>
          <p className="text-2xl font-medium text-on-surface-variant mb-10 leading-relaxed">"Descobri que estava perdendo mais de R$400 por mês só em coisas bobas. Assustador como a gente não percebe a falta de controle."</p>
          <div className="flex items-center gap-4">
             <div className="w-14 h-14 bg-primary-container rounded-full flex items-center justify-center text-primary font-bold text-xl">MV</div>
             <div>
               <div className="font-bold text-xl text-on-surface">Marcos V.</div>
               <div className="text-sm text-on-surface-variant">Usuário há 3 meses</div>
             </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-12 rounded-3xl text-left shadow-lg border border-outline-variant/10 hover:shadow-xl transition-shadow">
          <div className="flex text-secondary mb-6 gap-1">
            {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
          </div>
          <p className="text-2xl font-medium text-on-surface-variant mb-10 leading-relaxed">"Em poucas semanas já consegui economizar. Ver as notificações de alerta do app muda os hábitos na hora. Melhor investimento que fiz."</p>
          <div className="flex items-center gap-4">
             <div className="w-14 h-14 bg-secondary-container rounded-full flex items-center justify-center text-on-secondary-container font-bold text-xl">JR</div>
             <div>
               <div className="font-bold text-xl text-on-surface">Juliana R.</div>
               <div className="text-sm text-on-surface-variant">Usuário há 1 ano</div>
             </div>
          </div>
        </div>
      </div>
      <div className="inline-flex items-center gap-4 bg-surface-container-low px-8 py-4 rounded-full">
         <div className="flex -space-x-3">
           <div className="w-10 h-10 rounded-full border-4 border-surface bg-primary text-on-primary flex items-center justify-center text-xs font-bold">1k+</div>
           <div className="w-10 h-10 rounded-full border-4 border-surface bg-secondary text-on-primary flex items-center justify-center text-xs font-bold">2k+</div>
           <div className="w-10 h-10 rounded-full border-4 border-surface bg-error text-on-primary flex items-center justify-center text-xs font-bold">5k+</div>
         </div>
         <p className="text-xl font-medium text-on-surface-variant">Mais de <span className="text-primary font-black">5.000 usuários</span> já usam o EasyFinance</p>
      </div>
    </div>
  </section>
);

// O QUE MUDA (RESULTADOS)
const Results: React.FC = () => (
  <section className="py-24 bg-surface-container-highest px-6">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-4xl lg:text-5xl font-extrabold text-on-surface mb-16">O que muda quando você começa a usar</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-surface-container-lowest flex flex-col items-center p-10 rounded-3xl shadow-sm hover:scale-105 transition-transform duration-300">
          <span className="material-symbols-outlined text-6xl mb-6 text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <span className="text-2xl font-bold text-on-surface">Mais controle financeiro</span>
        </div>
        <div className="bg-surface-container-lowest flex flex-col items-center p-10 rounded-3xl shadow-sm hover:scale-105 transition-transform duration-300">
          <span className="material-symbols-outlined text-6xl mb-6 text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>block</span>
          <span className="text-2xl font-bold text-on-surface">Menos gastos impulsivos</span>
        </div>
        <div className="bg-surface-container-lowest flex flex-col items-center p-10 rounded-3xl shadow-sm hover:scale-105 transition-transform duration-300">
          <span className="material-symbols-outlined text-6xl mb-6 text-error" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
          <span className="text-2xl font-bold text-on-surface">Dinheiro sobrando no fim do mês</span>
        </div>
      </div>
    </div>
  </section>
);

// SIMULAÇÃO DE PERDA
const LossSimulation: React.FC = () => (
  <section className="py-20 lg:py-32 bg-primary text-on-primary px-6">
    <div className="max-w-4xl mx-auto text-center">
      <span className="material-symbols-outlined text-6xl mb-8 opacity-50" style={{ fontVariationSettings: "'FILL' 1" }}>trending_down</span>
      <h2 className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tight">
        Se você gasta R$20 por dia sem perceber...
      </h2>
      <div className="my-12">
        <p className="text-2xl md:text-3xl font-medium text-on-primary/80 uppercase tracking-widest mb-4">Isso representa mais de</p>
        <span className="text-6xl md:text-8xl font-black bg-surface-container-lowest text-primary px-8 py-4 rounded-3xl inline-block shadow-2xl -rotate-2 hover:rotate-0 transition-transform">
          R$ 600 por mês.
        </span>
      </div>
      <p className="text-2xl mt-12 font-bold text-on-primary/90 bg-on-primary/10 inline-block px-8 py-4 rounded-full backdrop-blur-sm border border-on-primary/10">O que você faria com R$7.200 a mais por ano?</p>
    </div>
  </section>
);

// GARANTIA
const Guarantee: React.FC = () => (
  <section className="py-20 bg-surface-container-low px-6">
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10 text-center md:text-left bg-surface-container-lowest p-12 rounded-3xl shadow-xl border border-outline-variant/10">
      <div className="bg-primary/10 p-6 rounded-full shrink-0">
        <span className="material-symbols-outlined text-7xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
      </div>
      <div>
        <h3 className="text-3xl lg:text-4xl font-black text-on-surface mb-4">Teste grátis por 7 dias</h3>
        <p className="text-xl text-on-surface-variant font-medium">Cancele quando quiser. Sem pegadinhas, sem ressentimentos, totalmente sem compromisso.</p>
      </div>
    </div>
  </section>
);


const LandingPage: React.FC = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <Hero />
      <IdentificationSection />
      <HowItWorks />
      <BentoGrid />
      <AISection />
      <LossSimulation />
      <Testimonials />
      <Results />
      <Guarantee />
      <CTA />
      <Footer />
    </div>
  );
};

export default LandingPage;
