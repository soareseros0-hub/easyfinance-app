import React, { useState } from 'react';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goal: any) => Promise<void>;
}

const ICONS = [
  { value: 'emoji_events', label: 'Troféu' },
  { value: 'flight', label: 'Viagem' },
  { value: 'directions_car', label: 'Carro' },
  { value: 'shield', label: 'Reserva Segura' },
  { value: 'home', label: 'Casa' },
  { value: 'school', label: 'Estudos' },
];

const COLORS = [
  { value: 'bg-primary', label: 'Azul Escuro (Primária)' },
  { value: 'bg-secondary', label: 'Verde (Secundária)' },
  { value: 'bg-error', label: 'Vermelho (Erro/Alerta)' },
  { value: 'bg-tertiary', label: 'Roxo (Terciária)' },
  { value: 'bg-on-surface-variant', label: 'Cinza (Neutro)' },
];

const GoalModal: React.FC<GoalModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [icon, setIcon] = useState('emoji_events');
  const [color, setColor] = useState('bg-primary');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const parsedAmount = parseFloat(targetAmount.replace(',', '.'));
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Por favor, insira um valor válido para a meta (ex: 1000.00).');
      return;
    }

    setLoading(true);
    try {
      await onSave({
        name,
        target_amount: parsedAmount,
        icon,
        color
      });
      
      // Cleanup states
      setName('');
      setTargetAmount('');
      setIcon('emoji_events');
      setColor('bg-primary');
      
      onClose();
    } catch (error) {
      console.error('Erro ao salvar meta no modal:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/20 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-surface-container-lowest w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 self-center">
        <div className="p-8 bg-primary text-on-primary">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Planejamento</span>
            <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full transition-colors leading-none">
              <span className="material-symbols-outlined font-black">close</span>
            </button>
          </div>
          <h2 className="text-3xl font-black">Nova Meta Financeira</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Valor Alvo (Objetivo)</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-black text-xl">R$</span>
              <input 
                type="number" 
                step="0.01"
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="0,00"
                className="w-full bg-surface-container-low h-18 pl-16 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-surface-container transition-all text-2xl font-black text-primary outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Nome da Meta</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Viagem para o Japão..."
              className="w-full bg-surface-container-low h-14 px-6 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-surface-container transition-all text-sm font-bold text-primary outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Ícone</label>
              <div className="relative">
                <select 
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full bg-surface-container-low h-14 px-5 pl-12 rounded-2xl border-2 border-transparent focus:border-secondary transition-all text-xs font-black text-primary outline-none appearance-none"
                >
                  {ICONS.map(i => (
                    <option key={i.value} value={i.value}>{i.label}</option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">{icon}</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Cor Temática</label>
              <select 
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full bg-surface-container-low h-14 px-5 rounded-2xl border-2 border-transparent focus:border-secondary transition-all text-xs font-black text-primary outline-none appearance-none"
              >
                {COLORS.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full h-16 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl active:scale-95 bg-primary text-on-primary hover:bg-primary-container shadow-primary/20"
          >
            {loading ? 'SALVANDO...' : 'CRIAR META'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GoalModal;
