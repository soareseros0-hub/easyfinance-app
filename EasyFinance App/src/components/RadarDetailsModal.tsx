import React from 'react';

interface RadarDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RadarDetailsModal: React.FC<RadarDetailsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/20 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-surface-container-lowest w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 self-center max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-8 bg-primary text-on-primary shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Estimativa Mensal</span>
            <button onClick={onClose} className="p-2 hover:bg-on-primary/10 rounded-full transition-colors leading-none">
              <span className="material-symbols-outlined font-black">close</span>
            </button>
          </div>
          <h2 className="text-3xl font-black">Visão Detalhada</h2>
        </div>

        <div className="p-8 space-y-8 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {/* Potencial de Economia */}
          <section className="space-y-4">
            <div className="flex flex-col">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Potencial de Economia</h3>
              <p className="text-xs text-on-surface-variant/70 mb-4">Baseado nos seus padrões de consumo de 'Gastos Pequenos'.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-outline-variant/10">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Café & Snacks</p>
                <p className="text-xl font-black text-primary">R$ 280,00</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-outline-variant/10">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Transporte Curto</p>
                <p className="text-xl font-black text-primary">R$ 140,00</p>
              </div>
            </div>
          </section>

          {/* Alertas Recentes */}
          <section className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Alertas Recentes</h3>
            <div className="space-y-3">
              <div className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-outline-variant/10 flex gap-4 items-start">
                <div className="bg-orange-100 p-3 rounded-2xl">
                  <span className="material-symbols-outlined text-orange-600 font-bold">notification_important</span>
                </div>
                <div>
                  <h4 className="font-black text-sm text-primary mb-1">Streaming: Aumento detectado</h4>
                  <p className="text-xs text-on-surface-variant/70 leading-relaxed">Sua assinatura Netflix subiu de R$ 39,90 para R$ 55,90.</p>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-outline-variant/10 flex gap-4 items-start">
                <div className="bg-red-100 p-3 rounded-2xl">
                  <span className="material-symbols-outlined text-red-600 font-bold">restaurant</span>
                </div>
                <div>
                  <h4 className="font-black text-sm text-primary mb-1">Gasto em Restaurantes alto</h4>
                  <p className="text-xs text-on-surface-variant/70 leading-relaxed">Você gastou 15% a mais que a média dos últimos 3 meses.</p>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-outline-variant/10 flex gap-4 items-start">
                <div className="bg-green-100 p-3 rounded-2xl">
                  <span className="material-symbols-outlined text-green-600 font-bold">check_circle</span>
                </div>
                <div>
                  <h4 className="font-black text-sm text-primary mb-1">Fatura Nubank fechada</h4>
                  <p className="text-xs text-on-surface-variant/70 leading-relaxed">Valor dentro do planejado para este mês. Bom trabalho!</p>
                </div>
              </div>
            </div>
          </section>

          {/* Próximos Compromissos */}
          <section className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Próximos Compromissos</h3>
            <div className="bg-primary text-on-primary p-6 rounded-[2.5rem] shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-on-primary/10 pb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-on-primary/10 p-3 rounded-2xl text-center min-w-[3.5rem]">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Out</p>
                    <p className="text-lg font-black">10</p>
                  </div>
                  <p className="font-bold text-sm">Aluguel</p>
                </div>
                <p className="font-black">R$ 2.450,00</p>
              </div>

              <div className="flex items-center justify-between border-b border-on-primary/10 pb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-on-primary/10 p-3 rounded-2xl text-center min-w-[3.5rem]">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Out</p>
                    <p className="text-lg font-black">15</p>
                  </div>
                  <p className="font-bold text-sm">Internet</p>
                </div>
                <p className="font-black">R$ 120,00</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-on-primary/10 p-3 rounded-2xl text-center min-w-[3.5rem]">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Out</p>
                    <p className="text-lg font-black">22</p>
                  </div>
                  <p className="font-bold text-sm">Seguro Auto</p>
                </div>
                <p className="font-black">R$ 185,00</p>
              </div>
            </div>
          </section>

          {/* Dica da IA */}
          <section className="bg-secondary p-8 rounded-[2.5rem] shadow-xl text-on-primary">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined font-black">auto_awesome</span>
              <h3 className="text-sm font-black uppercase tracking-widest">Dica da IA</h3>
            </div>
            <p className="text-sm leading-relaxed font-bold italic">
              "Se você reduzir o café diário em 50% nas próximas duas semanas, poderá antecipar sua meta de 'Viagem Japão' em 12 dias."
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RadarDetailsModal;
