import React, { useState } from 'react';
import { useCategories } from '../hooks/useData';

interface BudgetLimitsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BudgetLimitsModal: React.FC<BudgetLimitsModalProps> = ({ isOpen, onClose }) => {
  const { categories } = useCategories();
  const [limits, setLimits] = useState<Record<string, number>>({
    'Moradia': 2500,
    'Alimentação': 1200,
    'Transporte': 600,
    'Lazer': 400,
    'Saúde': 500,
  });
  const [aiAlerts, setAiAlerts] = useState(true);
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSaving(true);
    // Simulating save
    setTimeout(() => {
      setSaving(false);
      onClose();
    }, 1000);
  };

  const handleLimitChange = (name: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setLimits(prev => ({ ...prev, [name]: numValue }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/20 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-surface-container-lowest w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 self-center max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-8 bg-primary text-on-primary shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Planejamento</span>
            <button onClick={onClose} className="p-2 hover:bg-on-primary/10 rounded-full transition-colors leading-none">
              <span className="material-symbols-outlined font-black">close</span>
            </button>
          </div>
          <h2 className="text-3xl font-black leading-tight">Ajustar Limites <br/> de Gastos</h2>
        </div>

        <div className="p-8 space-y-8 overflow-y-auto overflow-x-hidden custom-scrollbar">
          <div className="flex flex-col">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Controle sua liberdade</h3>
            <p className="text-xs text-on-surface-variant/70 mb-4">Defina quanto você deseja gastar em cada categoria por mês.</p>
          </div>

          <div className="space-y-4">
            {categories.map((cat) => {
              const limit = limits[cat.name] || 0;
              const usage = Math.floor(Math.random() * (limit * 1.2)); // Simulating current usage
              const progress = limit > 0 ? Math.min((usage / limit) * 100, 100) : 0;
              const isOver = usage > limit;

              return (
                <div key={cat.id} className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-black/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-xl font-bold">{cat.icon || 'category'}</span>
                      </div>
                      <span className="font-black text-sm text-primary uppercase tracking-wider">{cat.name}</span>
                    </div>
                    <div className="relative max-w-[120px]">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-primary/40">R$</span>
                      <input 
                        type="number"
                        value={limit}
                        onChange={(e) => handleLimitChange(cat.name, e.target.value)}
                        className="w-full bg-surface-container-low h-10 pl-8 pr-4 rounded-xl border border-transparent focus:border-primary focus:bg-surface-container transition-all text-sm font-black text-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-on-surface-variant/60">Gasto Atual: R$ {usage.toLocaleString('pt-BR')}</span>
                      <span className={isOver ? 'text-error' : 'text-secondary'}>{progress}%</span>
                    </div>
                    <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${isOver ? 'bg-error' : 'bg-secondary'}`} 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* AI Toggle */}
          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-sm border border-black/5 flex items-center justify-between">
            <div className="flex-1 pr-4">
              <h4 className="font-black text-sm text-primary mb-1">Ativar Alertas de IA</h4>
              <p className="text-[10px] text-on-surface-variant/70 leading-relaxed uppercase tracking-tighter">Receber notificação ao atingir 80% do limite. Nossa inteligência preverá gastos futuros com base no seu histórico.</p>
            </div>
            <button 
              onClick={() => setAiAlerts(!aiAlerts)}
              className={`w-14 h-8 rounded-full transition-all p-1 flex items-center ${aiAlerts ? 'bg-secondary' : 'bg-surface-container-high'}`}
            >
              <div className={`w-6 h-6 bg-surface-container-lowest rounded-full transition-transform shadow-md ${aiAlerts ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <button 
            onClick={handleSave}
            disabled={saving}
            className="w-full h-16 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl bg-primary text-on-primary hover:bg-primary-container shadow-primary/20 active:scale-95 flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                SALVANDO...
              </>
            ) : 'SALVAR AJUSTES'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetLimitsModal;
