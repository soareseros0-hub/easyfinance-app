import React, { useState } from 'react';
import { useCategories } from '../hooks/useData';

interface BillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bill: any) => Promise<void>;
}

const BillModal: React.FC<BillModalProps> = ({ isOpen, onClose, onSave }) => {
  const { categories } = useCategories();
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave({
        label,
        amount: parseFloat(amount),
        category_id: categoryId || null,
        due_date: dueDate,
        status: 'pending'
      });
      onClose();
      // Reset form
      setLabel('');
      setAmount('');
      setCategoryId('');
    } catch (error) {
      console.error('Erro ao salvar conta:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/20 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-surface-container-lowest w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 self-center">
        <div className="p-8 bg-primary text-on-primary">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Planejamento Financeiro</span>
            <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full transition-colors leading-none">
              <span className="material-symbols-outlined font-black">close</span>
            </button>
          </div>
          <h2 className="text-3xl font-black">Nova Conta</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Valor</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-black text-xl">R$</span>
              <input 
                type="number" 
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0,00"
                className="w-full bg-surface-container-low h-18 pl-16 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-surface-container transition-all text-2xl font-black text-primary outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Descrição</label>
            <input 
              type="text" 
              required
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Ex: Aluguel, Internet, Netflix..."
              className="w-full bg-surface-container-low h-14 px-6 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-surface-container transition-all text-sm font-bold text-primary outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Categoria</label>
              <select 
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-surface-container-low h-14 px-5 rounded-2xl border-2 border-transparent focus:border-primary transition-all text-xs font-black text-primary outline-none appearance-none"
              >
                <option value="">Selecione...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Vencimento</label>
              <input 
                type="date" 
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-surface-container-low h-14 px-5 rounded-2xl border-2 border-transparent focus:border-primary transition-all text-xs font-black text-primary outline-none"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full h-16 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl bg-primary text-on-primary hover:bg-primary-container shadow-primary/20 active:scale-95"
          >
            {loading ? 'SALVANDO...' : 'REGISTRAR CONTA'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BillModal;
