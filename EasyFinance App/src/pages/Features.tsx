import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Features: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface font-inter flex flex-col">
      <Navbar />

      <section className="py-24 px-6 flex-1 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-primary mb-6">Tudo que você precisa para crescer.</h1>
          <p className="text-on-surface-variant text-xl">Aproveite a Inteligência Artificial, gráficos preditivos e um ledger nativo para mudar a forma como você enxerga números.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-surface-container-lowest shadow-sm p-12 rounded-[48px] h-96 flex flex-col justify-end relative overflow-hidden">
            <div className="absolute top-12 left-12"><span className="material-symbols-outlined text-6xl text-secondary">smart_toy</span></div>
            <h3 className="text-3xl font-bold text-primary mb-2">Previsão por IA</h3>
            <p className="text-on-surface-variant">Saiba quanto vai sobrar no fim do mês antes mesmo de gastar.</p>
          </div>
          <div className="bg-surface-container-lowest shadow-sm p-12 rounded-[48px] h-96 flex flex-col justify-end relative overflow-hidden">
            <div className="absolute top-12 left-12"><span className="material-symbols-outlined text-6xl text-primary">donut_large</span></div>
            <h3 className="text-3xl font-bold text-primary mb-2">Relatórios Exclusivos</h3>
            <p className="text-on-surface-variant">Classificação de gastos inteligente visualizando exatamente pra onde seu dinheiro vai.</p>
          </div>
        </div>

        <div className="text-center py-20 px-6 bg-primary rounded-[48px] text-on-primary">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8">Sinta a experiência.</h2>
          <Link to="/login" className="bg-white text-primary px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform inline-block">Comece de Graça</Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};
export default Features;
