import React, { useState } from 'react';
import { useBills, useTransactions, useProfile, useDataMutations } from '../hooks/useData';
import BillModal from '../components/BillModal';

const AccountsReports: React.FC = () => {
  const { bills, loading: billsLoading, refresh: refreshBills } = useBills();
  const { transactions } = useTransactions();
  const { profile } = useProfile();
  const { toggleBillStatus, addBill } = useDataMutations();

  const [modalOpen, setModalOpen] = useState(false);

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    await toggleBillStatus(id, currentStatus);
    refreshBills();
  };

  const handleSaveBill = async (bill: any) => {
    await addBill(bill);
    refreshBills();
  };

  const loading = billsLoading;

  const pendingBills = bills.filter(b => b.status === 'pending');
  const foodExpenses = transactions
    .filter(tx => tx.categories?.name === 'Alimentação')
    .reduce((sum, tx) => sum + (parseFloat(tx.amount) || 0), 0);
  
  const income = profile?.monthly_income || 8000;
  const foodPercentage = Math.round((foodExpenses / income) * 100) || 28;

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center p-6 bg-surface text-primary font-black animate-pulse uppercase tracking-[0.2em]">Sincronizando Contas...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-12 mb-24 md:mb-0 font-inter">
      {/* Header & Insights Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="animate-in fade-in slide-in-from-left-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tight mb-2">Contas e Relatórios</h1>
            <p className="text-on-surface-variant font-black uppercase tracking-[0.2em] text-[10px] opacity-60">Foco Editorial: Gestão de Fluxo e Crescimento</p>
          </div>
          <div className="bg-secondary-container p-6 rounded-3xl flex items-center gap-6 max-w-md shadow-2xl shadow-secondary/10 border border-secondary/10 animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="w-14 h-14 bg-surface-container-lowest rounded-2xl flex items-center justify-center text-secondary shadow-md transition-transform hover:rotate-12 cursor-pointer">
              <span className="material-symbols-outlined font-bold text-3xl">trending_up</span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-black text-on-secondary-container/50 mb-1">Insight de Momentum</p>
              <p className="text-on-secondary-container font-black text-xl leading-tight">Você está gastando {foodPercentage}% da sua renda em alimentação.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Section 1: Minhas Contas (Upcoming Bills) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-primary uppercase tracking-tight">Minhas Contas</h2>
            {pendingBills.length > 0 && (
              <span className="bg-error/10 text-error text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-2">
                <span className="material-symbols-outlined text-sm font-bold">warning</span>
                {pendingBills.length} Pendentes
              </span>
            )}
          </div>
          
          <div className="fluid-ledger-card p-6 flex flex-col gap-4">
            {bills.length > 0 ? (
              bills.map((bill, i) => (
                <div 
                  key={i} 
                  className={`flex items-center justify-between py-5 group px-5 rounded-2xl transition-all duration-300 ${bill.status === 'pending' ? 'bg-error/5 border-l-4 border-error' : 'hover:bg-surface-container-low'}`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center transition-transform group-hover:scale-105 ${bill.status === 'pending' ? 'text-error' : 'text-primary'}`}>
                      <span className="material-symbols-outlined text-2xl font-bold">{bill.icon || 'receipt_long'}</span>
                    </div>
                    <div>
                      <p className="font-bold text-primary text-lg leading-tight mb-1">{bill.name}</p>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${bill.status === 'pending' ? 'text-error' : 'text-on-surface-variant/60'}`}>
                        Vence em {new Date(bill.due_date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleToggleStatus(bill.id, bill.status)}
                    className="text-right group-hover:scale-105 transition-transform"
                  >
                    <p className="text-xl font-black text-primary mb-1">R$ {parseFloat(bill.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    <div className="flex items-center justify-end gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${bill.status === 'paid' ? 'bg-secondary' : 'bg-error'}`} />
                      <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${bill.status === 'paid' ? 'text-secondary' : 'text-error'}`}>
                        {bill.status === 'paid' ? 'PAGO' : 'PENDENTE'}
                      </span>
                    </div>
                  </button>
                </div>
              ))
            ) : (
              <div className="py-20 text-center opacity-30">
                <span className="material-symbols-outlined text-6xl mb-4">account_balance_wallet</span>
                <p className="text-xs font-black uppercase tracking-[0.3em]">Nenhuma conta registrada</p>
              </div>
            )}
            <button 
              onClick={() => setModalOpen(true)}
              className="btn-primary mt-4 h-14 flex items-center justify-center gap-3 relative overflow-hidden group"
            >
              <span className="material-symbols-outlined font-bold group-hover:rotate-90 transition-transform">add</span>
              <span className="font-black uppercase tracking-widest text-[10px]">Adicionar Nova Conta</span>
            </button>
          </div>
        </div>

        {/* Section 2: Relatórios */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-primary uppercase tracking-tight">Relatórios Analíticos</h2>
            <div className="flex gap-3">
              <button className="px-6 h-10 bg-surface-container-lowest border border-outline-variant rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-sm hover:bg-surface-container-low transition-all">
                {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
              </button>
              <button className="w-10 h-10 bg-surface-container-lowest border border-outline-variant rounded-full text-primary shadow-sm hover:bg-surface-container-low transition-all flex items-center justify-center">
                <span className="material-symbols-outlined text-lg">filter_list</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="fluid-ledger-card p-10 col-span-1 md:col-span-2">
              <div className="flex justify-between items-start mb-14">
                <div>
                  <h3 className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] mb-2 leading-none">Comparativo de Saldo</h3>
                  <p className="text-4xl font-black text-primary">R$ {income.toLocaleString('pt-BR')}</p>
                </div>
                <span className="bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-secondary/10">+4.2% vs Mês Anterior</span>
              </div>
              {/* Simplified Bar Chart */}
              <div className="flex items-end justify-between h-48 gap-8 pb-4 px-4 overflow-hidden">
                {[
                  { m: 'FEV', h: '75%', active: false },
                  { m: 'MAR', h: '50%', active: false },
                  { m: 'ABR', h: '85%', active: false },
                  { m: 'MAI', h: '70%', active: true },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                    <div className="w-full bg-surface-container-low rounded-t-3xl relative overflow-hidden transition-all duration-500 hover:bg-surface-container-high" style={{ height: bar.h }}>
                      <div className={`absolute inset-0 rounded-t-3xl transition-all duration-700 ${bar.active ? 'bg-primary shadow-2xl shadow-primary/30 transform translate-y-0' : 'bg-primary/10 group-hover:bg-primary/20 transform translate-y-1'}`} />
                    </div>
                    <span className={`text-[10px] font-black tracking-widest ${bar.active ? 'text-primary' : 'text-on-surface-variant/30'}`}>{bar.m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fluid-ledger-card p-10">
              <h3 className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.4em] mb-10 leading-none">Categorias</h3>
              <div className="relative w-44 h-44 mx-auto mb-10">
                <div className="w-full h-full rounded-full border-[20px] border-surface-container flex items-center justify-center relative shadow-inner">
                  {/* Conic Gradient for UI representation */}
                  <div className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(#061449 0% 35%, #006d37 35% 65%, #ba1a1a 65% 85%, #eceef0 85% 100%)', opacity: 0.1 }} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-primary tracking-tighter">{foodPercentage}%</span>
                    <span className="text-[8px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">Alimentos</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Alimentação', val: `${foodPercentage}%`, color: 'bg-primary' },
                  { label: 'Moradia', val: '27%', color: 'bg-primary/20' },
                  { label: 'Transporte', val: '25%', color: 'bg-secondary' }
                ].map((c, i) => (
                  <div key={i} className="flex items-center justify-between text-xs transition-opacity hover:opacity-70 cursor-default">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${c.color} shadow-sm`} />
                      <span className="font-black text-on-surface-variant uppercase tracking-widest text-[9px]">{c.label}</span>
                    </div>
                    <span className="font-black text-primary font-mono">{c.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary rounded-3xl p-10 shadow-2xl shadow-primary/30 flex flex-col justify-between overflow-hidden relative group cursor-pointer hover:scale-[1.02] transition-all duration-500">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-on-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              <h3 className="text-on-primary/20 text-[10px] font-black uppercase tracking-[0.5em] mb-8 leading-none">Saúde Financeira</h3>
              <div className="relative z-10">
                <p className="text-on-primary text-2xl font-black mb-6 leading-tight">Você poupou R$ {(income * 0.15).toLocaleString('pt-BR')} este mês.</p>
                <div className="text-secondary font-black flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
                  Estratégias de investimento
                  <span className="material-symbols-outlined text-lg font-bold">arrow_forward</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BillModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSave={handleSaveBill} 
      />
    </div>
  );
};

export default AccountsReports;
