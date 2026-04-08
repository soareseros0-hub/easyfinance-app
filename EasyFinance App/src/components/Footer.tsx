import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest py-16 px-6 md:px-12 border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 font-inter">
        {/* Left Col */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="text-primary text-2xl font-black tracking-tighter">EasyFinance</Link>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            A plataforma inteligente que humaniza suas finanças e potencializa seus sonhos através do controle e organização.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-sm">language</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-sm">mail</span>
            </a>
          </div>
        </div>

        {/* Produto */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary mb-2">Produto</h4>
          <Link to="/features" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Funcionalidades</Link>
          <Link to="/pricing" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Planos e Preços</Link>
          <Link to="/security" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Segurança</Link>
          <Link to="/dashboard" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Dashboard</Link>
        </div>

        {/* Suporte */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary mb-2">Suporte</h4>
          <Link to="/legal/help" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Central de Ajuda</Link>
          <Link to="/legal/blog" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Blog</Link>
          <Link to="/legal/community" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Comunidade</Link>
          <Link to="/legal/contact" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Contato</Link>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary mb-2">Legal</h4>
          <Link to="/legal/privacy" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Privacidade</Link>
          <Link to="/legal/terms" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Termos de Uso</Link>
          <Link to="/legal/cookies" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Cookies</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
