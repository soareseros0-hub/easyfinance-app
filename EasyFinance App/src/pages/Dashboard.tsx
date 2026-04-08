import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDataMutations, useGoals } from '../hooks/useData';
import { useFinancialSummary } from '../hooks/useFinancialSummary';
import TransactionModal from '../components/TransactionModal';
import RadarDetailsModal from '../components/RadarDetailsModal';
import BudgetLimitsModal from '../components/BudgetLimitsModal';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    totalIncome,
    totalExpenses,
    balance,
    usagePercentage,
    transactions,
    pendingBills,
    loading,
    refreshTx,
  } = useFinancialSummary('this_month');
  const { goals, loading: goalsLoading } = useGoals();
  const { addTransaction } = useDataMutations();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'income' | 'expense'>('expense');
  const [radarDetailsOpen, setRadarDetailsOpen] = useState(false);
  const [budgetLimitsOpen, setBudgetLimitsOpen] = useState(false);

  const handleOpenModal = (type: 'income' | 'expense') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleSaveTransaction = async (tx: any) => {
    await addTransaction(tx);
    refreshTx();
  };

  const isLoading = loading || goalsLoading;

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center p-6 bg-surface text-primary font-black animate-pulse">CARREGANDO DASHBOARD...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 pb-32 md:pb-8 font-inter">
      {/* Alert Banner */}
      {usagePercentage >= 80 && (
        <div className="mb-8 p-4 bg-error/10 text-error rounded-xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <span className="material-symbols-outlined font-bold">warning</span>
          <p className="font-bold text-sm">Atenção: você já utilizou {usagePercentage}% da sua renda este mês.</p>
        </div>
      )}

      {/* Top Metrics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="fluid-ledger-card p-6 border-b-4 border-primary/20">
          <p className="text-on-surface-variant text-[10px] font-black tracking-widest mb-2 uppercase">Saldo atual</p>
          <h2 className="text-3xl font-black text-primary tracking-tight">
            R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
          <div className="mt-4 flex items-center gap-2">
            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-[10px] font-black flex items-center gap-1">
              <span className="material-symbols-outlined text-xs font-bold">trending_up</span> 4.2%
            </span>
            <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">este mês</span>
          </div>
        </div>

        <div className="fluid-ledger-card p-6 border-b-4 border-secondary/20">
          <p className="text-on-surface-variant text-[10px] font-black tracking-widest mb-2 uppercase">Entradas</p>
          <h2 className="text-3xl font-black text-secondary tracking-tight">
            R$ {totalIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
          <div className="mt-4 flex items-center gap-2 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">calendar_today</span> {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
          </div>
        </div>

        <div className="fluid-ledger-card p-6 border-b-4 border-error/20">
          <p className="text-on-surface-variant text-[10px] font-black tracking-widest mb-2 uppercase">Saídas</p>
          <h2 className="text-3xl font-black text-error tracking-tight">
            R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
          <div className="mt-4 flex items-center gap-2 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">arrow_downward</span> Projeção estável
          </div>
        </div>

        <div className="fluid-ledger-card p-6 border-b-4 border-primary/10">
          <p className="text-on-surface-variant text-[10px] font-black tracking-widest mb-2 uppercase">Restante</p>
          <h2 className="text-3xl font-black text-primary tracking-tight">
            R$ {(balance - totalExpenses).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
          <div className="mt-4 flex items-center gap-2 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">schedule</span> {(30 - new Date().getDate())} dias restantes
            {pendingBills.length > 0 && (
              <span className="ml-2 text-error font-black">• {pendingBills.length} CONTAS</span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Financial Radar Card */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="bg-primary text-on-primary p-8 lg:p-12 rounded-3xl relative overflow-hidden shadow-2xl shadow-primary/20">
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <span className="text-[10px] tracking-[0.3em] text-on-primary/60 font-black uppercase mb-4 block leading-none">Radar Financeiro EasyFinance</span>
                <h3 className="text-3xl lg:text-4xl font-extrabold mb-8 leading-tight">
                  {usagePercentage < 80 
                    ? `Você ainda tem saldo de R$ ${( balance ).toLocaleString('pt-BR')} este mês sem comprometer seu orçamento.`
                    : `Seu orçamento está comprometido em ${usagePercentage}%. Recomendamos cautela nos próximos gastos.`}
                </h3>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setRadarDetailsOpen(true)}
                    className="btn-secondary px-8 h-12 text-xs transition-all active:scale-95"
                  >
                    Ver Detalhes
                  </button>
                  <button 
                    onClick={() => setBudgetLimitsOpen(true)}
                    className="bg-on-primary/10 px-8 h-12 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-on-primary/20 transition-all border border-on-primary/10 backdrop-blur-sm active:scale-95"
                  >
                    Ajustar Limites
                  </button>
                </div>
              </div>
              
              {/* Radial Gauge */}
              <div className="relative w-48 h-48 shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-on-primary/10" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="12" />
                  <circle 
                    className="text-secondary" 
                    cx="96" cy="96" fill="transparent" r="80" 
                    stroke="currentColor" 
                    strokeDasharray="502.4" 
                    strokeDashoffset={502.4 - (502.4 * usagePercentage / 100)} 
                    strokeWidth="12" 
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-4xl font-black">{usagePercentage}%</span>
                  <span className="text-[10px] uppercase tracking-widest font-black opacity-60">Usado</span>
                </div>
              </div>
            </div>
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full -mr-24 -mt-24 blur-3xl opacity-50"></div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button 
              onClick={() => handleOpenModal('income')}
              className="group fluid-ledger-card p-8 flex items-center justify-between hover:bg-secondary transition-all cursor-pointer"
            >
              <div className="text-left">
                <p className="text-on-surface-variant group-hover:text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-2 leading-none">Movimentação</p>
                <h4 className="text-xl font-black text-primary">Adicionar Receita</h4>
              </div>
              <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-primary transition-transform group-hover:scale-110">add_circle</span>
            </button>
            <button 
              onClick={() => handleOpenModal('expense')}
              className="group fluid-ledger-card p-8 flex items-center justify-between hover:bg-primary transition-all cursor-pointer"
            >
              <div className="text-left">
                <p className="text-on-surface-variant group-hover:text-on-primary/40 font-black uppercase tracking-[0.2em] text-[10px] mb-2 leading-none">Despesa</p>
                <h4 className="text-xl font-black text-primary group-hover:text-on-primary">Adicionar Gasto</h4>
              </div>
              <span className="material-symbols-outlined text-4xl text-error group-hover:text-on-primary transition-transform group-hover:scale-110">remove_circle</span>
            </button>
          </div>
        </div>

        {/* Expense Chart Side Panel */}
        <div className="lg:col-span-4 fluid-ledger-card p-8 flex flex-col">
          <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-10 leading-none">Gastos por Categoria</h4>
          <div className="relative w-full aspect-square mb-10 flex items-center justify-center">
            {/* Simple SVG Donut representation */}
            <svg className="w-5/6 h-5/6" viewBox="0 0 100 100">
              <circle cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" className="text-surface-container" strokeWidth="18" />
              <circle cx="50" cy="50" fill="transparent" r="40" stroke="#061449" strokeDasharray="251.2" strokeDashoffset="60" strokeWidth="18" strokeLinecap="round" />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-black mb-1">Total Gasto</span>
              <span className="text-2xl font-black text-primary">R$ {totalExpenses.toLocaleString('pt-BR')}</span>
            </div>
          </div>
          <div className="space-y-5 flex-grow">
            {[
              { label: 'Moradia', value: '42%', color: 'bg-primary' },
              { label: 'Alimentação', value: '28%', color: 'bg-secondary' },
              { label: 'Transporte', value: '15%', color: 'bg-error' },
              { label: 'Lazer', value: '8%', color: 'bg-primary-container' },
            ].map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${cat.color} shadow-sm`}></div>
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{cat.label}</span>
                </div>
                <span className="text-xs font-black text-primary font-mono">{cat.value}</span>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/transactions')} className="w-full mt-10 h-14 border border-outline-variant text-primary font-black rounded-2xl hover:bg-primary/5 transition-all uppercase tracking-widest text-[10px]">
            Relatório Completo
          </button>
        </div>
      </div>

      {/* Financial Goals */}
      <section className="mt-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-primary uppercase tracking-tight">Suas Metas Financeiras</h3>
          <button onClick={() => navigate('/goals')} className="text-[10px] font-black tracking-widest text-primary uppercase hover:underline">Gerenciar Metas</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.length > 0 ? (
            goals.slice(0, 3).map((goal, idx) => {
              const current = parseFloat(goal.current_amount) || 0;
              const target = parseFloat(goal.target_amount) || 1;
              const progress = Math.min(Math.round((current / target) * 100), 100);
              
              return (
                <div key={idx} className="fluid-ledger-card p-6 border-b-4" style={{ borderColor: `${goal.color}33` }}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${goal.color}15`, color: goal.color }}>
                      <span className="material-symbols-outlined font-bold text-2xl">{goal.icon || 'trending_up'}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface text-lg leading-none mb-1">{goal.label}</h4>
                      <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest">Progresso • {progress}%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    <span>R$ {current.toLocaleString('pt-BR')}</span>
                    <span>R$ {target.toLocaleString('pt-BR')}</span>
                  </div>
                  
                  <div className="h-3 bg-surface-container rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${progress}%`, backgroundColor: goal.color }}
                    ></div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full border-2 border-dashed border-outline-variant/20 rounded-3xl p-12 text-center">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/30 mb-4">flag</span>
              <p className="text-on-surface-variant font-bold text-sm uppercase tracking-widest">Nenhuma meta ativa. Comece a planejar seu futuro hoje!</p>
              <button onClick={() => navigate('/goals')} className="mt-6 font-black text-primary text-[10px] uppercase tracking-widest hover:underline">Criar Minha Primeira Meta</button>
            </div>
          )}
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="mt-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-primary uppercase tracking-tight">Últimas Atividades</h3>
          <button onClick={() => navigate('/transactions')} className="text-[10px] font-black tracking-widest text-primary uppercase hover:underline">Ver todas</button>
        </div>
        <div className="fluid-ledger-card overflow-hidden">
          <div className="divide-y divide-outline-variant/5">
            {transactions.length > 0 ? (
              transactions.map((tx, idx) => (
                <div key={idx} className="p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors group">
                  <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 ${tx.type === 'income' ? 'bg-secondary/10' : 'bg-surface-container-low'} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105`}>
                      <span className={`material-symbols-outlined font-bold text-2xl ${tx.type === 'income' ? 'text-secondary' : 'text-primary'}`}>
                        {tx.type === 'income' ? 'payments' : 'shopping_bag'}
                      </span>
                    </div>
                    <div>
                      <h5 className="font-bold text-on-surface text-lg leading-tight mb-1">{tx.label}</h5>
                      <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest">Categoria • {new Date(tx.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  <span className={`text-lg transition-transform group-hover:translate-x-[-4px] ${tx.type === 'income' ? 'text-secondary' : 'text-error'} font-black`}>
                    {tx.type === 'income' ? '+' : '-'} R$ {parseFloat(tx.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-on-surface-variant font-bold text-sm uppercase tracking-widest opacity-50">
                Nenhuma transação encontrada. Comece a registrar suas finanças!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Modals */}
      <TransactionModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTransaction}
        type={modalType}
      />
      <RadarDetailsModal 
        isOpen={radarDetailsOpen}
        onClose={() => setRadarDetailsOpen(false)}
      />
      <BudgetLimitsModal 
        isOpen={budgetLimitsOpen}
        onClose={() => setBudgetLimitsOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
