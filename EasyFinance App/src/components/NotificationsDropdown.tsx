import React from 'react';

interface NotificationsDropdownProps {
  onClose: () => void;
}

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({ onClose }) => {
  // Mock notifications for demonstration
  const notifications = [
    {
      id: 1,
      type: 'evolution',
      title: 'Meta de Evolução!',
      message: `Você economizou R$ 850,00 esse mês, sua evolução é de 42% em relação ao mês anterior. Parabéns!`,
      time: 'Há 2 horas',
      icon: 'trending_up',
      color: 'bg-secondary-container/20 text-on-secondary-container',
      isNew: true
    },
    {
      id: 2,
      type: 'limit',
      title: 'Limite atingido',
      message: 'Você atingiu 80% do seu limite de gastos na categoria Alimentação.',
      time: 'Há 5 horas',
      icon: 'warning',
      color: 'bg-error/10 text-error',
      isNew: false
    },
    {
      id: 3,
      type: 'tip',
      title: 'Dica do Assistente',
      message: 'Se você reduzir 10% do gasto com Lazer, poderá atingir sua meta de reserva de emergência 2 meses antes.',
      time: 'Ontem',
      icon: 'lightbulb',
      color: 'bg-primary/10 text-primary',
      isNew: false
    }
  ];

  return (
    <div className="absolute top-14 right-0 w-[420px] bg-surface-container-low/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-outline-variant/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
        <div>
          <h3 className="text-on-surface font-black text-lg tracking-tight">Notificações</h3>
          <p className="text-on-surface-variant text-xs font-medium">Sua jornada financeira em tempo real</p>
        </div>
        <button 
          onClick={onClose}
          className="text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="max-h-[480px] overflow-y-auto custom-scrollbar p-3">
        {notifications.map((n) => (
          <div 
            key={n.id}
            className={`p-4 rounded-2xl mb-2 transition-all hover:bg-surface-container-low group cursor-pointer ${n.isNew ? 'bg-primary/5' : ''}`}
          >
            <div className="flex gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${n.color} transition-transform group-hover:scale-110`}>
                <span className="material-symbols-outlined text-2xl font-black">{n.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-on-surface font-inter font-black text-xs uppercase tracking-widest">{n.title}</span>
                  <span className="text-on-surface-variant/60 text-[10px] font-medium">{n.time}</span>
                </div>
                <p className="text-on-surface-variant text-xs leading-relaxed font-medium">
                  {n.message}
                </p>
              </div>
              {n.isNew && (
                <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-outline-variant/10 bg-surface-container-low/50">
        <button className="w-full py-3 bg-primary text-on-primary rounded-2xl font-black text-[10px] uppercase tracking-widest hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
          Ver todas as atividades
        </button>
      </div>
    </div>
  );
};

export default NotificationsDropdown;
