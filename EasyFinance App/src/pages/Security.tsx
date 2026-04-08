import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Security: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface font-inter flex flex-col">
      <Navbar />
      
      {/* Hero */}
      <section className="bg-primary text-on-primary py-32 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
          <span className="material-symbols-outlined text-6xl text-secondary-container">shield_lock</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">Segurança Institucional.</h1>
          <p className="text-xl opacity-80 max-w-2xl">Seus dados são protegidos por criptografia de ponta a ponta e camadas nativas das normas financeiras globais.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6 md:px-12 flex-1 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-surface-container-lowest p-12 rounded-[48px] shadow-sm">
          <span className="material-symbols-outlined text-4xl text-primary mb-6">lock</span>
          <h3 className="text-2xl font-bold text-primary mb-4">Criptografia Local</h3>
          <p className="text-on-surface-variant leading-relaxed">Protegemos suas chaves transacionais na hora de salvar e de buscar os dados do seu banco.</p>
        </div>
        <div className="bg-surface-container-lowest p-12 rounded-[48px] shadow-sm">
          <span className="material-symbols-outlined text-4xl text-primary mb-6">policy</span>
          <h3 className="text-2xl font-bold text-primary mb-4">100% LGPD</h3>
          <p className="text-on-surface-variant leading-relaxed">Você é dono da sua informação. Pode exportar, deletar ou extrair relatórios das suas despesas a qualquer hora.</p>
        </div>
        <div className="bg-surface-container-lowest p-12 rounded-[48px] shadow-sm">
          <span className="material-symbols-outlined text-4xl text-primary mb-6">dns</span>
          <h3 className="text-2xl font-bold text-primary mb-4">Servidores Suíços</h3>
          <p className="text-on-surface-variant leading-relaxed">Seu banco de dados individual é mascarado e roda sob a maior confiabilidade financeira de cloud do mundo.</p>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};
export default Security;
