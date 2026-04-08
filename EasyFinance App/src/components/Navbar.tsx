import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  return (
    <nav className="glass-nav font-inter antialiased border-b border-outline-variant/10 bg-surface/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-black tracking-tight text-primary">
          EasyFinance
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="/features">Recursos</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="/pricing">Preços</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="/security">Segurança</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-on-surface-variant hover:text-primary transition-colors font-bold text-sm hidden sm:block">
            Entrar
          </Link>
          <button 
            onClick={() => navigate('/login')}
            className="btn-primary py-2 px-6 text-sm"
          >
            Cadastre-se
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
