import React from 'react';

const BentoGrid: React.FC = () => {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-primary mb-6">Por que você continua perdendo?</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">Entenda como a falta de ferramentas certas afunda seu orçamento em pequenos vazamentos financeiros diários.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
          {/* Benefit 1 */}
          <div className="md:col-span-8 bg-surface-container-lowest p-10 rounded-xl flex flex-col justify-between group hover:shadow-xl transition-all duration-500 overflow-hidden relative">
            <div>
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-on-primary mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-4">Você não sabe onde seu dinheiro foi parar</h3>
              <p className="text-on-surface-variant text-lg max-w-md">Sem registrar e centralizar tudo em um lugar, os pequenos gastos no fim do mês viram um rombo gigante na sua conta.</p>
            </div>
            <div className="mt-8 flex justify-end">
              <img 
                className="w-64 h-40 object-cover rounded-lg rotate-3 group-hover:rotate-0 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnO4cZaYANqzRwMv-CDKmeGeFLDQH4VlWvV0kNmGb3QP5NuctS-rkci9XkoI6r6Mo2-HrgQU1GHPDcq6c66ruYLLzxvcCC57V21s7y8zK-eKUP3OiREmFcqQPTuseZ2lFMULy12qZucaE3s79Vu-NogeSfBzF8bqVYHsCIy6te37WiKh57KjRBW0Br8ulBYASBlFzn1MOj5tD-IKSIowZuOgZFoO5f4SCP_KMsuXbtKonPqfyknf8HMC4WmOBi8x7AbPiQNz_8WGE" 
                alt="Finanças Abstract" 
              />
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="md:col-span-4 bg-secondary-container p-10 rounded-xl flex flex-col justify-between group hover:shadow-xl transition-all duration-500 text-on-secondary-container">
            <div>
              <div className="w-14 h-14 bg-on-secondary-container/30 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-3xl">trending_down</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 leading-tight">Sem limites, você entra no vermelho</h3>
              <p className="opacity-80 font-medium">Sem alertas inteligentes que avisam o limite, você gasta além do que ganha e acaba dependendo de cheque especial.</p>
            </div>
            <div className="mt-12 text-6xl font-black opacity-10 uppercase">- R$</div>
          </div>

          {/* Benefit 3 */}
          <div className="md:col-span-4 bg-primary p-10 rounded-xl flex flex-col justify-between group hover:shadow-xl transition-all duration-500 text-on-primary">
            <div>
              <div className="w-14 h-14 bg-secondary-container rounded-2xl flex items-center justify-center text-on-secondary-container mb-8">
                <span className="material-symbols-outlined text-3xl">savings</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 leading-tight">O dinheiro acaba antes do mês terminar</h3>
              <p className="opacity-80 font-medium">Sem prever gastos futuros, qualquer imprevisto te pega de surpresa e consome toda sua renda.</p>
            </div>
            <div className="mt-8">
              <div className="w-full bg-on-primary/20 h-2 rounded-full overflow-hidden">
                <div className="bg-secondary-container h-full w-[90%]"></div>
              </div>
              <div className="flex justify-between mt-2 text-[10px] font-bold tracking-widest uppercase opacity-60">
                <span>Gasto Real</span>
                <span>Alerta!</span>
              </div>
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="md:col-span-8 bg-surface-container-lowest p-10 rounded-xl flex items-center gap-10 group hover:shadow-xl transition-all duration-500 overflow-hidden">
            <div className="flex-1">
              <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-3xl">notifications_active</span>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-4">Pagando juros por puro esquecimento</h3>
              <p className="text-on-surface-variant text-lg">Sem um sistema que te lembre, contas atrasadas com juros abusivos sugam o dinheiro que deveria ser seu lucro.</p>
            </div>
            <div className="hidden lg:block w-1/3">
              <div className="space-y-4">
                <div className="bg-surface-container-low p-4 rounded-lg flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-error"></div>
                  <span className="text-sm font-bold">15 dias em atraso: Cartão</span>
                </div>
                <div className="bg-surface-container-low p-4 rounded-lg flex items-center gap-3 opacity-50">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  <span className="text-sm font-bold">Pago: Internet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
