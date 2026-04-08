import React, { useState } from 'react';
import { useCategories, useDataMutations } from '../hooks/useData';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: any) => Promise<void>;
  type: 'income' | 'expense';
}

const AVAILABLE_ICONS = [
  'payments', 'restaurant', 'shopping_cart', 'directions_car', 'home', 
  'medical_services', 'fitness_center', 'school', 'flight', 'sports_esports',
  'account_balance', 'local_gas_station', 'movie', 'smartphone', 'category'
];

const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, type }) => {
  const { categories, refresh: refreshCategories } = useCategories();
  const { addCategory } = useDataMutations();
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // New Category State
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState('category');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let finalCategoryId = categoryId;

      setErrorMsg('');

      if (isCreatingCategory && newCategoryName) {
        const response = await addCategory({ name: newCategoryName, icon: newCategoryIcon });
        if (response?.error) throw response.error;
        if (response?.data) {
          finalCategoryId = response.data.id;
          // Refresh the categories list so the new one appears
          await refreshCategories();
        }
      }

      await onSave({
        label,
        amount: parseFloat(amount),
        category_id: finalCategoryId || null,
        date,
        type
      });
      
      onClose();
      // Reset form
      setLabel('');
      setAmount('');
      setCategoryId('');
      setIsCreatingCategory(false);
      setNewCategoryName('');
      setNewCategoryIcon('category');
    } catch (error: any) {
      console.error('Erro ao salvar:', error);
      setErrorMsg(error.message || 'Erro ao salvar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/20 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-surface-container-lowest w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 self-center">
        <div className={`p-8 ${type === 'income' ? 'bg-secondary text-on-primary' : 'bg-primary text-on-primary'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-100">Nova Movimentação</span>
            <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full transition-colors leading-none text-on-primary">
              <span className="material-symbols-outlined font-black">close</span>
            </button>
          </div>
          <h2 className="text-3xl font-black text-on-primary">{type === 'income' ? 'Adicionar Receita' : 'Registrar Gasto'}</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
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
                className="w-full bg-surface-container-low h-18 pl-16 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-surface-container transition-all text-2xl font-black text-primary outline-none"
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
              placeholder="Ex: Aluguel, Salário, Mercado..."
              className="w-full bg-surface-container-low h-14 px-6 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-surface-container transition-all text-sm font-bold text-primary outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Categoria</label>
              <div className="relative">
                <select 
                  value={isCreatingCategory ? 'new' : categoryId}
                  onChange={(e) => {
                    if (e.target.value === 'new') {
                      setIsCreatingCategory(true);
                      setCategoryId('');
                    } else {
                      setIsCreatingCategory(false);
                      setCategoryId(e.target.value);
                    }
                  }}
                  className="w-full bg-surface-container-low h-14 px-5 rounded-2xl border-2 border-transparent focus:border-secondary transition-all text-xs font-black text-primary outline-none appearance-none"
                >
                  <option value="">Selecione...</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                  <option value="new" className="text-secondary font-bold">+ ✨ Nova Categoria...</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary/40 font-black">expand_more</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">Data</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-surface-container-low h-14 px-5 rounded-2xl border-2 border-transparent focus:border-secondary transition-all text-xs font-black text-primary outline-none"
              />
            </div>
          </div>

          {isCreatingCategory && (
            <div className="p-6 bg-secondary/5 rounded-[2rem] border-2 border-secondary/20 space-y-5 animate-in slide-in-from-top-4 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-secondary block ml-1">Nome da Nova Categoria</label>
                <input 
                  type="text" 
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Ex: Lazer, Saúde..."
                  className="w-full bg-surface-container-low h-12 px-5 rounded-xl border-2 border-transparent focus:border-secondary transition-all text-xs font-bold text-primary outline-none"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-secondary block ml-1">Escolha um Ícone</label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_ICONS.map(icon => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setNewCategoryIcon(icon)}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        newCategoryIcon === icon 
                        ? 'bg-secondary text-on-primary shadow-lg shadow-secondary/30 scale-110' 
                        : 'bg-surface-container text-secondary hover:bg-secondary/10'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">{icon}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-bold">
              ⚠️ {errorMsg}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full h-16 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed ${
              type === 'income' 
              ? 'bg-secondary text-on-primary hover:bg-[#00381c] shadow-secondary/20'
              : 'bg-primary text-on-primary hover:bg-primary-container shadow-primary/20'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"/>
                SALVANDO...
              </span>
            ) : 'CONFIRMAR'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
