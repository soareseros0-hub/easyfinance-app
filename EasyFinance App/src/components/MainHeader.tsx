import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useData';
import UserDropdown from './UserDropdown';
import NotificationsDropdown from './NotificationsDropdown';

const MainHeader: React.FC = () => {
  const { user } = useAuth();
  const { profile } = useProfile();
  const location = useLocation();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    setIsNotificationsOpen(false);
  };

  const toggleNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    setIsUserMenuOpen(false);
  };

  const closeMenus = () => {
    setIsUserMenuOpen(false);
    setIsNotificationsOpen(false);
  };

  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-outline-variant/10 py-4 px-6 sticky top-0 z-50 transition-all duration-300">
      {/* Click outside overlay */}
      {(isUserMenuOpen || isNotificationsOpen) && (
        <div className="fixed inset-0 z-40" onClick={closeMenus}></div>
      )}
      
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full relative z-50">
        <div className="flex items-center gap-8">
          <Link to={user ? "/dashboard" : "/"} className="text-primary text-2xl font-black font-inter tracking-tighter hover:scale-105 transition-transform">
            EasyFinance
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 font-inter">
            {user ? (
              <>
                <Link to="/dashboard" className={`text-sm tracking-tight transition-colors font-bold ${location.pathname === '/dashboard' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>Dashboard</Link>
                <Link to="/reports" className={`text-sm tracking-tight transition-colors font-bold ${location.pathname === '/reports' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>Relatórios</Link>
                <Link to="/transactions" className={`text-sm tracking-tight transition-colors font-bold ${location.pathname === '/transactions' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>Extrato</Link>
                <Link to="/goals" className={`text-sm tracking-tight transition-colors font-bold ${location.pathname === '/goals' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>Metas</Link>
              </>
            ) : (
              <>
                <Link to="/features" className="text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">Recursos</Link>
                <Link to="/pricing" className="text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">Preços</Link>
                <Link to="/security" className="text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">Segurança</Link>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-2 sm:gap-4 relative">
              <Link to="/ai-assistant" className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest transition-all ${
                location.pathname === '/ai-assistant' 
                ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' 
                : 'bg-primary-container/10 text-primary hover:bg-primary-container/20'
              }`}>
                <span className="material-symbols-outlined text-sm font-black">smart_toy</span>
                IA Assistant
              </Link>
              <div className="h-6 w-px bg-outline-variant/20 mx-2 hidden sm:block" />
              
              <div className="relative">
                <button 
                  onClick={toggleNotifications}
                  className={`p-2 rounded-xl transition-all active:scale-90 relative ${isNotificationsOpen ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-container'}`}
                >
                  <span className="material-symbols-outlined text-2xl">notifications</span>
                  <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
                </button>
                {isNotificationsOpen && <NotificationsDropdown onClose={closeMenus} />}
              </div>

              <div className="relative">
                <button 
                  onClick={toggleUserMenu}
                  className={`w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border-2 transition-all hover:scale-105 shadow-sm focus:ring-2 focus:ring-primary/20 ${
                    isUserMenuOpen ? 'border-primary' : 'border-outline-variant/10'
                  }`}
                >
                  <img 
                    className="w-full h-full object-cover" 
                    src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'User')}&background=061449&color=fff`} 
                    alt="User" 
                  />
                </button>
                {isUserMenuOpen && <UserDropdown onClose={closeMenus} />}
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-on-surface-variant hover:text-primary transition-colors font-black text-[11px] uppercase tracking-widest hidden sm:block px-4">
                Entrar
              </Link>
              <Link 
                to="/login?signup=true"
                className="bg-primary text-on-primary px-6 py-3 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
              >
                Começar Grátis
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default MainHeader;
