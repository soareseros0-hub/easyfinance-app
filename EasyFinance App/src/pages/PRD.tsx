import React from 'react';

const PRD: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <header className="mb-16">
        <span className="text-xs font-black tracking-[0.3em] text-secondary uppercase mb-4 block animate-pulse">Internal Documentation</span>
        <h1 className="text-5xl md:text-7xl font-black text-primary tracking-tighter mb-6 leading-none">PRD EasyFinance</h1>
        <p className="text-xl text-on-surface-variant font-medium max-w-2xl leading-relaxed">
          The Fluid Ledger: A premium fintech experience focused on momentum, clarity, and growth.
        </p>
      </header>

      <div className="space-y-16">
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-8 pb-4 border-b border-surface-container">01. Visão do Produto</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="fluid-ledger-card p-8 bg-primary text-on-primary">
              <h3 className="font-bold text-lg mb-4">O Problema</h3>
              <p className="opacity-85 leading-relaxed font-medium">Usuários premium sentem que apps financeiros são ou muito complexos (planilhas) ou muito infantis. Falta uma ferramenta que transmita autoridade e sofisticação.</p>
            </div>
            <div className="fluid-ledger-card p-8 bg-secondary text-on-primary">
              <h3 className="font-bold text-lg mb-4">A Solução</h3>
              <p className="opacity-70 leading-relaxed font-medium">Uma interface editorial, com tipografia forte (Inter Black) e feedback visual de "momentum" (radar de gastos), fugindo de dashboards genéricos.</p>
            </div>
          </div>
        </section>

        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-8 pb-4 border-b border-surface-container">02. Design Principles</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-8 group">
              <span className="text-4xl font-black text-surface-container-highest group-hover:text-primary transition-colors">01</span>
              <div>
                <h4 className="font-bold text-xl mb-2">Hierarquia Editorial</h4>
                <p className="text-on-surface-variant leading-relaxed">Uso de escalas tipográficas desproporcionais para guiar o olhar. O saldo não é apenas um número, é uma manchete.</p>
              </div>
            </div>
            <div className="flex items-start gap-8 group">
              <span className="text-4xl font-black text-surface-container-highest group-hover:text-primary transition-colors">02</span>
              <div>
                <h4 className="font-bold text-xl mb-2">Momentum Visua</h4>
                <p className="text-on-surface-variant leading-relaxed">Micro-interações que reforçam a sensação de progresso ou alerta. Cores que mudam sutilmente com base na saúde financeira.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-8 pb-4 border-b border-surface-container">03. Tech Stack</h2>
          <div className="flex flex-wrap gap-4">
            {['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Material Symbols'].map((tech, i) => (
              <span key={i} className="px-6 py-3 bg-surface-container-high text-primary font-black uppercase tracking-widest text-[10px] rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-32 pt-12 border-t border-surface-container text-center">
        <p className="text-[10px] font-black tracking-[0.2em] text-outline uppercase">Confidential • EasyFinance Team 2024</p>
      </footer>
    </div>
  );
};

export default PRD;
