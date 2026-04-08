import React from 'react';
import { Link } from 'react-router-dom';
import MainHeader from './MainHeader';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <MainHeader />

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      
      {/* Bottom Navigation (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 md:hidden bg-surface-container-low/80 backdrop-blur-2xl border-t border-outline-variant/20 rounded-t-[2.5rem] shadow-2xl">
        <Link to="/dashboard" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Home</span>
        </Link>
        <Link to="/transactions" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Extrato</span>
        </Link>
        <Link to="/ai-assistant" className="bg-primary text-on-primary w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 -mt-10 border-4 border-surface">
          <span className="material-symbols-outlined text-3xl font-bold">smart_toy</span>
        </Link>
        <Link to="/accounts" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">payments</span>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Contas</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Perfil</span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;
