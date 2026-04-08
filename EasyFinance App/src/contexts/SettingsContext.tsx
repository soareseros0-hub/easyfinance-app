import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface SettingsContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'system';
  });
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    let isCurrentlyDark = false;
    if (theme === 'system') {
      isCurrentlyDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } else {
      isCurrentlyDark = theme === 'dark';
    }

    setIsDark(isCurrentlyDark);
    if (isCurrentlyDark) {
      root.classList.add('dark');
    } else {
      root.classList.add('light'); // Tailwind doesn't strictly need .light but it's okay
    }
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    localStorage.setItem('theme', newTheme);
    setThemeState(newTheme);
  };

  return (
    <SettingsContext.Provider value={{ theme, setTheme, isDark }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
