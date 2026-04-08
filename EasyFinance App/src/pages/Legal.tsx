import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Legal: React.FC = () => {
  const { doc } = useParams();
  
  const title = doc === 'privacy' ? 'Política de Privacidade' : 
                doc === 'terms' ? 'Termos de Uso' : 
                doc === 'cookies' ? 'Política de Cookies' : 
                doc === 'help' ? 'Central de Ajuda' :
                doc === 'blog' ? 'Blog' :
                doc === 'community' ? 'Comunidade' :
                doc === 'contact' ? 'Contato' : 'Página Legal';

  return (
    <div className="min-h-screen bg-surface font-inter flex flex-col">
      <Navbar />

      <section className="py-24 px-6 flex-1 max-w-4xl mx-auto w-full">
        <h1 className="text-4xl font-black tracking-tighter text-primary border-b border-outline-variant/20 pb-8 mb-8">{title}</h1>
        <div className="prose prose-lg text-on-surface-variant">
          <p className="mb-4">Este é um documento de espaço reservado para <strong>{title}</strong>. Para adicionar o texto real, basta editar o conteúdo deste arquivo e as configurações na sua plataforma EasyFinance.</p>
          <p className="mb-4">Todos os direitos reservados à EasyFinance App.</p>
          <p className="mb-4">Última atualização: Março de 2026.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default Legal;
