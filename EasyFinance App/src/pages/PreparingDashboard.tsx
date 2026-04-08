import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const messages = [
  'Preparado para sua revira-volta financeira?',
  'Estamos preparando o seu Dashboard',
  'Finalizando...',
  'O seu Dashboard está pronto!'
];

const PreparingDashboard: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex(prev => {
        if (prev < messages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) {
          return prev + 2;
        }
        return 100;
      });
    }, 30);

    if (progress >= 100) {
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    }

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, [progress, navigate]);

  return (
    <div className="bg-surface min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md text-center">
        <div className="mb-12">
          <span className="material-symbols-outlined text-primary text-8xl animate-bounce" style={{ fontVariationSettings: "'FILL' 1" }}>
            account_balance
          </span>
        </div>

        <div className="h-2 bg-surface-container-high rounded-full overflow-hidden mb-8">
          <div 
            className="h-full bg-secondary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-on-surface-variant text-lg font-medium animate-pulse">
          {messages[messageIndex]}
        </p>
      </div>
    </div>
  );
};

export default PreparingDashboard;
