import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useFinancialSummary } from '../hooks/useFinancialSummary';

const Transactions: React.FC = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [period, setPeriod] = useState<'this_month' | 'last_month' | 'last_30_days' | 'all_time'>('this_month');

  const {
    totalIncome: totalIn,
    totalExpenses: totalOut,
    filteredTransactions,
    profile,
    loading,
    monthlyIncome,
  } = useFinancialSummary(period);


  const filteredTxs = filteredTransactions.filter(tx => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });


  const exportToPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    let periodLabel = 'Todo o Período';
    if (period === 'this_month') periodLabel = 'Este Mês';
    if (period === 'last_month') periodLabel = 'Mês Anterior';
    if (period === 'last_30_days') periodLabel = 'Últimos 30 Dias';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Relatório Financeiro EasyFinance</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
          body { font-family: 'Inter', sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          @media print {
            body { print-color-adjust: exact; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body class="p-12 text-slate-800 bg-white max-w-5xl mx-auto">
        <!-- Header -->
        <div class="flex justify-between items-start border-b-2 border-[#061449]/10 pb-12 mb-8">
          <div>
             <h1 class="text-4xl font-black text-[#061449] tracking-tighter flex items-center gap-1">
              easyfinance<span style="color: #006d37;">↗</span>
            </h1>
            <p class="text-xs text-slate-500 mt-2 font-medium">Relatório Oficial de Movimentações</p>
          </div>
          <div class="text-right">
            <h2 class="text-5xl font-black text-[#061449] uppercase tracking-tighter mb-4">Relatório</h2>
            <p class="text-lg font-bold text-slate-800 mb-8">${new Date().toLocaleDateString('pt-BR', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            <p class="text-sm font-bold text-slate-500 uppercase tracking-widest">Referência</p>
            <p class="text-xs text-slate-500 mt-1 font-medium">${periodLabel}<br>Filtro: ${filter === 'all' ? 'Todos' : filter === 'income' ? 'Entradas' : 'Saídas'}</p>
          </div>
        </div>

        <!-- Client Info -->
        <div class="mb-12 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
           <div>
              <h3 class="font-bold text-slate-400 uppercase tracking-widest text-[10px] mb-1">Dados do Cliente</h3>
              <p class="font-black text-xl text-[#061449]">${profile?.full_name || 'Usuário EasyFinance'}</p>
              <p class="text-sm text-slate-600 font-medium">${user?.email || 'email@naocadastrado.com'}</p>
           </div>
           <div class="text-right">
              <h3 class="font-bold text-slate-400 uppercase tracking-widest text-[10px] mb-1">Status</h3>
              <p class="font-black text-sm text-[#006d37]">REGULAR</p>
           </div>
        </div>

        <!-- Table -->
        <table class="w-full text-left border-collapse mb-12">
          <thead>
            <tr class="bg-[#061449] text-white">
              <th class="py-4 px-6 font-bold uppercase tracking-widest text-xs w-1/2 rounded-l-lg">Descrição do Item</th>
              <th class="py-4 px-6 font-bold uppercase tracking-widest text-xs">Data</th>
              <th class="py-4 px-6 font-bold uppercase tracking-widest text-xs">Categoria</th>
              <th class="py-4 px-6 font-bold uppercase tracking-widest text-xs text-right rounded-r-lg">Valor</th>
            </tr>
          </thead>
          <tbody>
            ${filteredTxs.map((tx) => `
              <tr class="border-b-2 border-slate-100">
                <td class="py-6 px-6">
                  <p class="font-black text-sm text-[#061449] mb-1">${tx.label || tx.description || tx.categories?.name || 'Movimentação Geral'}</p>
                  <p class="text-xs text-slate-400 font-medium">Natureza: ${tx.type === 'income' ? 'Entrada' : 'Saída'} - ${tx.categories?.name || 'Geral'}</p>
                </td>
                <td class="py-6 px-6 text-sm font-bold text-slate-600">${new Date(tx.date).toLocaleDateString('pt-BR')}</td>
                <td class="py-6 px-6 text-sm font-bold text-slate-600">${tx.categories?.name || 'Geral'}</td>
                <td class="py-6 px-6 text-sm font-black text-right ${tx.type === 'income' ? 'text-[#006d37]' : 'text-slate-800'}">
                  ${tx.type === 'income' ? '+' : '-'} R$ ${parseFloat(tx.amount).toLocaleString('pt-BR', {minimumFractionDigits:2})}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <!-- Totals -->
        <div class="flex justify-end mt-12">
          <div class="w-80">
            <div class="flex justify-between py-3 border-b-2 border-slate-100">
              <span class="font-bold text-slate-500 uppercase text-xs tracking-widest">Subtotal (Entradas) :</span>
              <span class="font-black text-slate-700">R$ ${totalIn.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
            </div>
            <div class="flex justify-between py-3 border-b-2 border-slate-100">
              <span class="font-bold text-slate-500 uppercase text-xs tracking-widest">Saídas Acumuladas :</span>
              <span class="font-black text-red-600">R$ ${totalOut.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
            </div>
            <div class="flex justify-between py-5 bg-[#061449] text-white px-6 mt-6 rounded-xl items-center shadow-lg">
              <span class="font-black uppercase text-sm tracking-widest">Saldo Final :</span>
              <span class="font-black text-2xl">R$ ${(totalIn - totalOut).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
            </div>
          </div>
        </div>
        
        <div class="mt-20 pt-8 border-t-2 border-[#061449]/10">
          <p class="text-sm font-black text-[#061449]">Obrigado por confiar na EasyFinance.</p>
          <div class="flex justify-between mt-8 text-xs font-medium text-slate-500">
             <div>
                <p class="font-bold uppercase tracking-widest text-[#061449] mb-2">Suporte?</p>
                <p>Email: ola@easyfinance.com</p>
             </div>
             <div class="text-right">
                <p class="font-bold uppercase tracking-widest text-[#061449] mb-2">Segurança de Dados</p>
                <p>Este é um documento confidencial e oficial.</p>
             </div>
          </div>
        </div>
        
        <script>
          window.onload = () => {
            setTimeout(() => {
              window.print();
            }, 1000);
          }
        </script>
      </body>
      </html>
    `;
    
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center uppercase tracking-widest font-black text-primary animate-pulse">Carregando Extrato...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 mb-24 md:mb-0 font-inter">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-primary tracking-tight mb-2">Extrato</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60">Controle completo do histórico</p>
        </div>
        
        <div className="flex gap-4">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as 'this_month' | 'last_month' | 'last_30_days' | 'all_time')}
            className="px-6 py-0 h-12 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-xs font-black uppercase tracking-wider text-primary shadow-sm hover:bg-surface-container-low transition-all cursor-pointer focus:outline-none"
          >
            <option value="this_month">Este Mês</option>
            <option value="last_month">Mês Anterior</option>
            <option value="last_30_days">Últimos 30 Dias</option>
            <option value="all_time">Todo o Período</option>
          </select>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex gap-2 md:gap-4 mb-4 sticky top-24 z-10 bg-surface/80 backdrop-blur pb-2">
        {['all', 'income', 'expense'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 md:px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container-high text-on-surface-variant hover:bg-outline-variant/30'}`}
          >
            {f === 'all' ? 'Todos' : f === 'income' ? 'Entradas' : 'Saídas'}
          </button>
        ))}
      </div>

      {/* Summary Row - Only show when filter is 'all' */}
      {filter === 'all' && (
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="fluid-ledger-card p-3 md:p-5 border-l-4 border-l-secondary">
            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-1">Entradas</p>
            <p className="text-sm md:text-2xl font-black text-secondary">R$ {totalIn.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            {monthlyIncome > 0 && (
              <p className="text-[7px] md:text-[9px] font-bold text-on-surface-variant/40 mt-1 uppercase tracking-wider">
                incl. R$ {monthlyIncome.toLocaleString('pt-BR')} fixo
              </p>
            )}
          </div>
          <div className="fluid-ledger-card p-3 md:p-5 border-l-4 border-l-error">
            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-1">Saídas</p>
            <p className="text-sm md:text-2xl font-black text-error">R$ {totalOut.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="fluid-ledger-card p-3 md:p-5 border-l-4 border-l-primary">
            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-1">Saldo</p>
            <p className={`text-sm md:text-2xl font-black ${(totalIn - totalOut) >= 0 ? 'text-primary' : 'text-error'}`}>
              R$ {(totalIn - totalOut).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      )}

      <div className="fluid-ledger-card p-4">
        {filteredTxs.length === 0 ? (
          <div className="p-10 text-center text-on-surface-variant/40">
            <p className="font-black uppercase tracking-widest text-xs">Nenhuma transação encontrada</p>
          </div>
        ) : (
          <div className="divide-y divide-outline-variant/10">
            {filteredTxs.map(tx => (
              <div key={tx.id} className="p-4 hover:bg-surface-container-low rounded-2xl transition-colors flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tx.type === 'income' ? 'bg-secondary/10 text-secondary' : 'bg-error/10 text-error'}`}>
                    <span className="material-symbols-outlined font-bold">
                      {tx.type === 'income' ? 'arrow_downward' : 'arrow_upward'}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-primary">{tx.label || tx.description || 'Movimentação'}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50">
                      {new Date(tx.date).toLocaleDateString('pt-BR')} • {tx.categories?.name || 'Geral'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-black text-lg ${tx.type === 'income' ? 'text-secondary' : 'text-primary'}`}>
                    {tx.type === 'income' ? '+' : '-'} R$ {parseFloat(tx.amount).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Botão de Exportar Movido para Baixo */}
      <div className="mt-8 flex justify-center">
        <button 
          onClick={exportToPDF} 
          className="px-8 h-14 bg-primary text-on-primary rounded-full text-xs font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-on-primary text-lg">description</span>
          Exportar relatorio em pdf
        </button>
      </div>
    </div>
  );
};

export default Transactions;
