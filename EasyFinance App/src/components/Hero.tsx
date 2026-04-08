import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="relative pt-16 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary-container/30 text-on-secondary-container rounded-full mb-4 md:mb-6">
            <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Alerta de Prejuízo</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-primary leading-[1.1] tracking-tight mb-4 md:mb-8">
            Você está perdendo dinheiro todos os meses <span className="text-secondary">— e nem percebe.</span>
          </h1>
          <p className="text-base md:text-xl text-on-surface-variant leading-relaxed mb-6 md:mb-10 max-w-lg">
            O EasyFinance mostra exatamente para onde seu dinheiro está indo e te ajuda a parar de perder dinheiro antes que seja tarde.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-4">
            <button 
              onClick={() => navigate('/login')}
              className="btn-primary text-sm md:text-base px-6 md:px-8 py-3 md:py-4"
            >
              Quero parar de perder dinheiro
            </button>
            <button className="px-6 md:px-8 py-3 md:py-4 bg-surface-container-lowest text-primary border-2 border-primary/10 font-bold rounded-full hover:bg-surface-container-low transition-all duration-300 text-sm md:text-base">
              Ver para onde vai
            </button>
          </div>
          <p className="text-xs md:text-sm text-on-surface-variant font-medium opacity-70 mb-8 md:12 flex items-center justify-center sm:justify-start gap-2">
             <span className="material-symbols-outlined text-xs md:text-sm">timer</span> Leva menos de 1 minuto • Sem compromisso
          </p>
          {/* Social Proof */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full border-4 border-surface" 
                  src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDrMLr7mQ80n1eeu8BwWJG7DpURo_CruWT7_b8UX4dwlX0WRtjn2_cPgXxz6vgIWpSnoZNhvs-zY1a5OVTLY3IsOHS1MasplMQEPyC4d8d_Vg9lwKDteXTmKnlUSdlQJ2k9Qbc6LDr5763mapXb3H3TEwBtNIBx5avuCPpOv16bCUFOBEfp59iI94ME3uy7cspor9ihmdkAvvOd8GvFMzQ48GmKNPtnXBiO9s38NWlviocATwoKmz1jAL7yFWzl-pOIE_05VrCpvKk`} 
                  alt={`User ${i}`}
                />
              ))}
            </div>
            <p className="text-xs md:text-sm font-medium text-on-surface-variant">
              Mais de <span className="text-primary font-bold">5.000 usuários</span> já pararam de perder.
            </p>
          </div>
        </div>
        
        <div className="relative lg:h-[600px]">
          {/* Dashboard Mockup */}
          <div className="fluid-ledger-card p-3 md:p-4 h-full relative z-20 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 mb-4 md:mb-6 px-2 md:px-4">
              <div className="w-3 h-3 rounded-full bg-error/40"></div>
              <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
              <div className="w-3 h-3 rounded-full bg-primary-container"></div>
            </div>
            <div className="space-y-4 md:space-y-6">
              {/* Balance Card Mockup */}
              <div className="bg-primary p-4 md:p-8 rounded-lg text-on-primary">
                <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-70">Desperdício Estimado</span>
                <div className="text-2xl md:text-4xl font-bold mt-2 text-on-primary">- R$ 684,50</div>
                <div className="mt-4 md:mt-6 flex items-center gap-2 text-secondary-container">
                  <span className="material-symbols-outlined text-sm md:text-base">trending_down</span>
                  <span className="text-xs md:text-sm font-bold">Aumentando todos os dias</span>
                </div>
              </div>
              {/* Small metric cards */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-surface-container-low p-4 md:p-6 rounded-lg inline-block">
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Ifood & Delivery</span>
                  <div className="text-lg md:text-xl font-bold text-primary mt-1">R$ 420</div>
                </div>
                <div className="bg-secondary-container/20 p-4 md:p-6 rounded-lg">
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Assinaturas inativas</span>
                  <div className="text-lg md:text-xl font-bold text-secondary mt-1">R$ 135</div>
                </div>
              </div>
              {/* Transaction List Mockup */}
              <div className="space-y-3 md:space-y-4 px-2">
                {[
                  { icon: 'shopping_bag', title: 'Compras por impulso', time: 'Hoje, 14:30', amount: '- R$ 342,00', color: 'text-error' },
                  { icon: 'restaurant', title: 'Restaurante caro', time: 'Ontem, 20:15', amount: '- R$ 120,50', color: 'text-error' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-surface-container flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-sm md:text-base">{item.icon}</span>
                      </div>
                      <div>
                        <div className="text-xs md:text-sm font-bold text-on-surface">{item.title}</div>
                        <div className="text-[10px] md:text-xs text-on-surface-variant">{item.time}</div>
                      </div>
                    </div>
                    <div className={`text-xs md:text-sm font-bold ${item.color}`}>{item.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Decorative accents */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl z-0"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl z-0"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
