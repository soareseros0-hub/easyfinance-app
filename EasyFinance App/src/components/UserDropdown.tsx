import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useData';

interface UserDropdownProps {
  onClose: () => void;
}

const UserDropdown: React.FC<UserDropdownProps> = ({ onClose }) => {
  const { user, signOut } = useAuth();
  const { profile } = useProfile();

  const handleLogout = async () => {
    await signOut();
    onClose();
  };

  return (
    <div className="absolute top-14 right-0 w-72 bg-surface-container-low/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-outline-variant/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="p-6 border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-primary/10 overflow-hidden shadow-inner">
            <img 
              className="w-full h-full object-cover" 
              src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'User')}&background=061449&color=fff`} 
              alt="Profile" 
            />
          </div>
          <div className="flex flex-col">
            <span className="text-on-surface font-black text-sm leading-tight truncate max-w-[160px]">
              {profile?.full_name || 'Usuário'}
            </span>
            <span className="text-on-surface-variant text-[11px] font-medium truncate max-w-[160px]">
              {user?.email}
            </span>
          </div>
        </div>
      </div>

      <div className="p-2">
        <Link 
          to="/profile" 
          onClick={onClose}
          className="flex items-center gap-3 w-full p-4 hover:bg-primary/5 rounded-xl transition-all group font-inter"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-xl">person</span>
          </div>
          <div className="flex flex-col">
            <span className="text-on-surface font-bold text-xs tracking-tight">Meu Perfil</span>
            <span className="text-on-surface-variant text-[10px]">Alterar fotos e dados</span>
          </div>
        </Link>

        <Link 
          to="/profile" // Link to settings or same profile page
          onClick={onClose}
          className="flex items-center gap-3 w-full p-4 hover:bg-secondary-container/10 rounded-xl transition-all group font-inter"
        >
          <div className="w-8 h-8 rounded-lg bg-secondary-container/20 flex items-center justify-center text-on-secondary-container group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-xl">settings</span>
          </div>
          <div className="flex flex-col">
            <span className="text-on-surface font-bold text-xs tracking-tight">Configurações</span>
            <span className="text-on-surface-variant text-[10px]">Preferências do sistema</span>
          </div>
        </Link>
      </div>

      <div className="p-2 border-t border-outline-variant/10">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-4 hover:bg-error/10 rounded-xl transition-all group font-inter text-error"
        >
          <div className="w-8 h-8 rounded-lg bg-error/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-xl">logout</span>
          </div>
          <span className="font-black text-xs uppercase tracking-widest">Sair da Conta</span>
        </button>
      </div>
    </div>
  );
};

export default UserDropdown;
