import React, { useState } from 'react';
import { useGoals, useDataMutations } from '../hooks/useData';
import GoalModal from '../components/GoalModal';

const Goals: React.FC = () => {
  const { goals, loading, refresh } = useGoals();
  const { addGoal } = useDataMutations();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalCurrent = goals.reduce((acc, goal) => acc + (parseFloat(goal.current_amount) || 0), 0);
  const totalTarget = goals.reduce((acc, goal) => acc + (parseFloat(goal.target_amount) || 0), 0);
  const globalPerc = totalTarget > 0 ? Math.min(Math.round((totalCurrent / totalTarget) * 100), 100) : 0;

  const handleSaveGoal = async (goalData: any) => {
    await addGoal(goalData);
    await refresh();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center uppercase tracking-widest font-black text-primary animate-pulse">Carregando Metas...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 mb-24 md:mb-0 font-inter">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tight mb-2">Metas Financeiras</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60">Crescimento Patrimonial Consistente</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary h-14 flex items-center gap-3">
          <span className="material-symbols-outlined font-bold">add</span>
          <span className="font-black uppercase tracking-widest text-[10px]">Nova Meta</span>
        </button>
      </header>

      {/* Hero Global Goal */}
      <div className="bg-primary/5 rounded-[3rem] p-10 border border-primary/10 mb-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-2">Acumulado Rumo aos Objetivos</p>
          <p className="text-4xl md:text-6xl font-black text-primary tracking-tighter mb-4">R$ {totalCurrent.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
          <div className="w-full h-4 bg-outline-variant/20 rounded-full overflow-hidden">
             <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${globalPerc}%` }}></div>
          </div>
          <p className="text-xs font-bold text-on-surface-variant mt-2">{globalPerc}% da Meta Global (R$ {totalTarget.toLocaleString('pt-BR', {minimumFractionDigits: 2})})</p>
        </div>
        <div className="w-32 h-32 flex-shrink-0 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-2xl shadow-primary/40">
           <span className="material-symbols-outlined text-5xl">emoji_events</span>
        </div>
      </div>

      {goals.length === 0 ? (
        <div className="p-16 text-center fluid-ledger-card border-dashed">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/20 mb-4">flag</span>
          <h3 className="text-xl font-black text-primary mb-2">Nenhuma meta ainda</h3>
          <p className="text-sm font-bold text-on-surface-variant mb-6">Comece planejando sua reserva de emergência ou uma viagem.</p>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary inline-flex items-center gap-2 h-12">
            <span className="material-symbols-outlined font-bold">add</span>
            Criar Minha Primeira Meta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {goals.map((goal) => {
            const current = parseFloat(goal.current_amount) || 0;
            const target = parseFloat(goal.target_amount) || 0;
            const perc = target > 0 ? Math.min(Math.round((current / target) * 100), 100) : 0;
            const isDone = perc === 100;
            return (
              <div key={goal.id} className={`fluid-ledger-card p-8 group transition-transform hover:-translate-y-2 ${isDone ? 'border-secondary/30 bg-secondary/5' : ''}`}>
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${isDone ? 'bg-secondary text-on-primary' : 'bg-surface-container-lowest text-primary'}`}>
                    <span className="material-symbols-outlined text-3xl">{goal.icon || 'star'}</span>
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${isDone ? 'bg-secondary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                    {isDone ? 'Atingida' : `${perc}%`}
                  </span>
                </div>
                
                <h3 className="font-black text-xl text-primary mb-1">{goal.name}</h3>
                <p className="text-sm font-bold text-on-surface-variant mb-6">
                  R$ {current.toLocaleString('pt-BR', {minimumFractionDigits: 2})} / <span className="opacity-50">R$ {target.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                </p>

                <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                   <div className={`h-full rounded-full transition-all duration-1000 ease-out ${isDone ? 'bg-secondary' : goal.color}`} style={{ width: `${perc}%` }}></div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <GoalModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveGoal} 
      />
    </div>
  );
};

export default Goals;
