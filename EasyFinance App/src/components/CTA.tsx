import React from 'react';
import { useNavigate } from 'react-router-dom';

const CTA: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="py-32 overflow-hidden bg-surface-container">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-3xl p-12 lg:p-24 relative overflow-hidden flex flex-col items-center text-center shadow-2xl">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-on-primary/10 rounded-full -mr-48 -mt-48 blur-3xl shadow-lg"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-primary/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>
          
          <h2 className="text-4xl lg:text-7xl font-black text-on-primary mb-8 max-w-4xl z-10 leading-tight">
            Pare de perder dinheiro todos os meses
          </h2>
          <p className="text-on-primary/80 text-2xl mb-12 max-w-2xl z-10 font-medium leading-relaxed">
            Junte-se a milhares de brasileiros que já estancaram a perda de dinheiro com o EasyFinance.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 z-10 w-full sm:w-auto">
            <button 
              onClick={() => navigate('/login')}
              className="btn-secondary text-xl px-12 py-6 hover:scale-105 transition-transform"
            >
              Quero começar agora
            </button>
            <button className="px-12 py-6 bg-transparent text-on-primary font-bold rounded-full hover:bg-on-primary/10 transition-all text-xl border-2 border-on-primary/30">
              Ver como funciona
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
