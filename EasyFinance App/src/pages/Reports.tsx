import React, { useMemo, useState } from 'react';
import { useFinancialSummary } from '../hooks/useFinancialSummary';

const COLORS = ['bg-primary', 'bg-secondary', 'bg-error', 'bg-tertiary', 'bg-primary/50', 'bg-secondary/50'];
const GRADIENT = 'conic-gradient(#061449 0% 35%, #006d37 35% 65%, #ba1a1a 65% 85%, #eceef0 85% 100%)'; // Simple mock gradient

const Reports: React.FC = () => {
  const { transactions, monthlyIncome: income } = useFinancialSummary();


  // Aggregate Category Breakdown
  const categoryStats = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense');
    const totalExpense = expenses.reduce((acc, tx) => acc + (parseFloat(tx.amount) || 0), 0);
    
    if (totalExpense === 0) return [];

    const grouped: Record<string, number> = {};
    expenses.forEach(tx => {
      const cat = tx.categories?.name || 'Outros';
      grouped[cat] = (grouped[cat] || 0) + (parseFloat(tx.amount) || 0);
    });

    return Object.keys(grouped).map((cat, i) => {
      const perc = Math.round((grouped[cat] / totalExpense) * 100) || 0;
      return { 
        label: cat, 
        val: `${perc}%`, 
        color: COLORS[i % COLORS.length] 
      };
    }).sort((a, b) => parseInt(b.val) - parseInt(a.val));
  }, [transactions]);

  const [month1, setMonth1] = useState<string>(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
  
  const [month2, setMonth2] = useState<string>(() => {
    const d = new Date();
    const prev = new Date(d.getFullYear(), d.getMonth() - 1, 1);
    return `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;
  });

  // Unique months from transactions for selection
  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    // Add last 6 months regardless of transactions
    const now = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    }
    transactions.forEach(tx => {
      const d = new Date(tx.date);
      months.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    });
    return Array.from(months).sort().reverse();
  }, [transactions]);

  const getMonthData = (monthStr: string) => {
    const [year, month] = monthStr.split('-').map(Number);
    const mtxs = transactions.filter(tx => {
      const d = new Date(tx.date);
      return d.getFullYear() === year && d.getMonth() === month - 1;
    });

    const inc = mtxs.filter(tx => tx.type === 'income').reduce((acc, t) => acc + (parseFloat(t.amount) || 0), 0) + (income);
    const exp = mtxs.filter(tx => tx.type === 'expense').reduce((acc, t) => acc + (parseFloat(t.amount) || 0), 0);
    
    return { 
      inc, 
      exp, 
      bal: inc - exp,
      label: new Date(year, month - 1).toLocaleString('pt-BR', { month: 'long', year: 'numeric' })
    };
  };

  const data1 = useMemo(() => getMonthData(month1), [month1, transactions, income]);
  const data2 = useMemo(() => getMonthData(month2), [month2, transactions, income]);

  const diffPerc = ((data1.bal - data2.bal) / (Math.abs(data2.bal) || 1)) * 100;

  // Aggregate Monthly History (Last 5 months)
  const monthlyStats = useMemo(() => {
    const months = [];
    const now = new Date();
    
    for (let i = 4; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const mStr = d.toLocaleString('pt-BR', { month: 'short' }).toUpperCase().replace('.', '');
      
      const txsInMonth = transactions.filter(tx => {
        const txDate = new Date(tx.date);
        return txDate.getMonth() === d.getMonth() && txDate.getFullYear() === d.getFullYear();
      });

      const monthIncome = txsInMonth.filter(tx => tx.type === 'income').reduce((acc, t) => acc + (parseFloat(t.amount) || 0), 0) + (income);
      const monthExpense = txsInMonth.filter(tx => tx.type === 'expense').reduce((acc, t) => acc + (parseFloat(t.amount) || 0), 0);
      const balance = monthIncome - monthExpense;

      months.push({
        m: mStr,
        balance,
        active: i === 0
      });
    }

    const maxBalance = Math.max(...months.map(m => m.balance), 1);
    
    return months.map(m => ({
      m: m.m,
      h: `${Math.max(10, Math.round((m.balance / maxBalance) * 100))}%`,
      active: m.active
    }));
  }, [transactions, income]);

  const topCategory = categoryStats[0] || { label: 'Indefinido', val: '0%' };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 mb-24 md:mb-0 font-inter">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tight mb-2">Relatórios Analíticos</h1>
        <p className="text-on-surface-variant font-black uppercase tracking-[0.2em] text-[10px] opacity-60">Visão preditiva de Patrimônio</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Momentum Metric */}
        <div className="bg-primary rounded-[3rem] p-10 shadow-2xl shadow-primary/30 flex flex-col justify-between overflow-hidden relative group lg:col-span-3">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-on-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
          <h3 className="text-on-primary/20 text-[10px] font-black uppercase tracking-[0.5em] mb-8 leading-none">Saúde Financeira Projetada</h3>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-on-primary text-3xl md:text-5xl font-black mb-2 leading-tight">R$ {(income * 0.15).toLocaleString('pt-BR')}</p>
              <p className="text-secondary-container opacity-80 text-sm font-bold uppercase tracking-widest">Baseado no Saldo Livre Ideal</p>
            </div>
          </div>
        </div>

        {/* Evolução Line Chart */}
        <div className="fluid-ledger-card p-10 lg:col-span-2">
          <h3 className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] mb-6 leading-none">Evolução do Saldo</h3>
          <div className="flex items-end justify-between h-48 gap-8 pb-4 px-4 overflow-hidden mt-8">
            {monthlyStats.map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                <div className="w-full bg-surface-container-low rounded-t-3xl relative overflow-hidden transition-all duration-500 hover:bg-surface-container-high" style={{ height: bar.h }}>
                  <div className={`absolute inset-0 rounded-t-3xl transition-all duration-700 ${bar.active ? 'bg-primary shadow-2xl transform translate-y-0' : 'bg-primary/10 group-hover:bg-primary/20 transform translate-y-1'}`} />
                </div>
                <span className={`text-[10px] font-black tracking-widest ${bar.active ? 'text-primary' : 'text-on-surface-variant/30'}`}>{bar.m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="fluid-ledger-card p-10">
          <h3 className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.4em] mb-10 leading-none">Por Categoria</h3>
          <div className="relative w-44 h-44 mx-auto mb-10">
            <div className="w-full h-full rounded-full border-[20px] border-surface-container flex items-center justify-center relative shadow-inner">
              <div className="absolute inset-0 rounded-full" style={{ background: GRADIENT, opacity: 0.1 }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-primary tracking-tighter">{topCategory.val}</span>
                <span className="text-[8px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">{topCategory.label.substring(0,10)}</span>
              </div>
            </div>
          </div>
          <div className="space-y-4 max-h-48 overflow-y-auto custom-scrollbar pr-2">
            {categoryStats.length === 0 && <p className="text-center text-[10px] font-black uppercase text-on-surface-variant/50">Sem dados este mês</p>}
            {categoryStats.map((c, i) => (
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
        {/* Monthly Comparison */}
        <div className="lg:col-span-3 fluid-ledger-card p-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 relative z-10">
            <div>
              <h3 className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.4em] mb-2 leading-none">Comparativo Mensal</h3>
              <p className="text-on-surface text-xl font-black tracking-tight">Análise Cruzada de Performance</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest pl-2">Mês A</span>
                <select 
                  value={month1}
                  onChange={(e) => setMonth1(e.target.value)}
                  className="bg-surface-container-low border-none rounded-xl px-4 py-2 text-xs font-black text-primary outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  {availableMonths.map(m => (
                    <option key={m} value={m}>{new Date(m).toLocaleString('pt-BR', { month: 'long', year: 'numeric' })}</option>
                  ))}
                </select>
              </div>
              
              <div className="text-primary font-black text-xs pt-5 opacity-30">VS</div>
              
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest pl-2">Mês B</span>
                <select 
                  value={month2}
                  onChange={(e) => setMonth2(e.target.value)}
                  className="bg-surface-container-low border-none rounded-xl px-4 py-2 text-xs font-black text-primary outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  {availableMonths.map(m => (
                    <option key={m} value={m}>{new Date(m).toLocaleString('pt-BR', { month: 'long', year: 'numeric' })}</option>
                  ))}
                </select>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              { label: 'Receita Total', val1: data1.inc, val2: data2.inc, color: 'text-secondary' },
              { label: 'Despesas Totais', val1: data1.exp, val2: data2.exp, color: 'text-error' },
              { label: 'Saldo Final', val1: data1.bal, val2: data2.bal, color: 'text-primary' },
            ].map((item, i) => {
              const delta = item.val1 - item.val2;
              const isPos = delta >= 0;
              return (
                <div key={i} className="bg-surface-container-low/40 rounded-[2.5rem] p-8 border border-outline-variant/10 group hover:scale-[1.02] transition-all duration-500">
                  <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-[0.3em] block mb-6">{item.label}</span>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest leading-none mb-1">Mês A</span>
                      <span className={`text-xl font-black ${item.color}`}>R$ {item.val1.toLocaleString('pt-BR')}</span>
                    </div>
                    <div className="w-10 h-[1px] bg-outline-variant/20 mx-2" />
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest leading-none mb-1">Mês B</span>
                      <span className="text-xl font-black text-on-surface-variant/60">R$ {item.val2.toLocaleString('pt-BR')}</span>
                    </div>
                  </div>

                  <div className={`mt-6 flex items-center justify-center gap-2 py-2 px-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${isPos ? 'bg-secondary/10 text-on-secondary-container' : 'bg-error/10 text-error'}`}>
                    <span className="material-symbols-outlined text-sm font-black">{isPos ? 'trending_up' : 'trending_down'}</span>
                    {isPos ? '+' : ''}{delta.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-primary rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-on-primary/40 text-[10px] font-black uppercase tracking-[0.5em] mb-2 leading-none">Variação de Performance</span>
              <p className="text-on-primary text-2xl font-black tracking-tighter">
                {diffPerc >= 0 ? 'Crescimento' : 'Retração'} de <span className={diffPerc >= 0 ? 'text-secondary-container' : 'text-error-container'}>{Math.abs(diffPerc).toFixed(1)}%</span>
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-on-primary/10 flex items-center justify-center text-on-primary">
                <span className="material-symbols-outlined">insights</span>
              </div>
              <div className="bg-on-primary/10 p-4 rounded-2xl backdrop-blur-md max-w-xs">
                <p className="text-on-primary/80 text-[10px] leading-relaxed font-medium">
                  {diffPerc >= 0 
                    ? 'Excelente! Você está mantendo uma curva de crescimento saudável em comparação ao mês base.' 
                    : 'Atenção. Houve uma redução no saldo livre. Analise as despesas extras do mês selecionado.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
