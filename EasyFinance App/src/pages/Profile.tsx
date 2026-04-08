import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useProfile, useDataMutations } from '../hooks/useData';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../contexts/SettingsContext';

const Profile: React.FC = () => {
  const { signOut } = useAuth();
  const { profile, refresh } = useProfile();
  const { updateProfile, uploadAvatar } = useDataMutations();
  const { t, i18n } = useTranslation();
  const { setTheme, isDark } = useSettings();
  
  const [income, setIncome] = useState('');
  const [saving, setSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (profile?.monthly_income) {
      setIncome(profile.monthly_income.toString());
    }
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (income !== profile?.monthly_income?.toString()) {
        await updateProfile({ monthly_income: parseFloat(income) || 0 });
        await refresh();
      }
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      try {
        await uploadAvatar(file);
        await refresh();
      } catch (err) {
        console.error('Error uploading photo:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-inter mb-24 md:mb-0">
      {/* Header */}
      <header className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-primary tracking-tight mb-2">{t('profile_settings')}</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60">{t('account_mgmt')}</p>
        </div>
      </header>

      <div className="space-y-8">
        {/* User Card */}
        <div className="fluid-ledger-card p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface shadow-xl bg-surface-container relative group">
            <img 
              src={profile?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuAmzuZKpAZ_hSoS5e5fkl4F-iHXVZTYlWQfMttot477bjCEx0sUQxi0_WU30d8BGON9GH7ddyRNUX3LfKSMPpZCH5RC3veAFSBgxRItC2UNVLJq0VKMRQwaL2kmfWq48semvx0Qne22U8YMXNPw8OzvBBuxv5tcYGsMweXL5m6ZdrYX3U1WHZY1PlbHTh4HmChHbv1CcjD9UoMZvGkYFCrdLd3iQrjKm-abzXcQQioQI_HknMjYf560O7VmWVj4ubIHx3acZauZY4M"} 
              alt="User" 
              className="w-full h-full object-cover"
            />
            {uploading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-black text-primary">{profile?.first_name || 'Usuário'}</h2>
            <p className="text-on-surface-variant mb-6">{profile?.email || 'email@exemplo.com'}</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
            <button 
              onClick={handlePhotoClick}
              disabled={uploading}
              className="px-6 py-2 bg-surface-container-high rounded-full text-[10px] font-black uppercase tracking-widest text-primary hover:bg-surface-container-highest transition-all inline-block active:scale-95 disabled:opacity-50"
            >
              {uploading ? 'Carregando...' : t('edit_photo')}
            </button>
          </div>
        </div>

        {/* Financial Settings */}
        <div className="fluid-ledger-card p-10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 border-b border-surface-container pb-4">{t('profile_settings')}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block ml-1">{t('monthly_income')}</label>
              <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-black text-xl">R$</span>
                <input 
                  type="number" 
                  step="0.01"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="w-full bg-surface-container-low h-18 pl-16 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-surface-container transition-all text-xl font-black text-primary outline-none"
                />
              </div>
            </div>
          </div>
          
          <button className="px-6 py-3 border-2 border-primary/10 rounded-full text-xs font-black uppercase tracking-widest text-primary hover:bg-surface-container-low transition-colors outline-none cursor-default opacity-50">
            {t('manage_categories')}
          </button>
        </div>

        {/* Preferences */}
        <div className="fluid-ledger-card p-10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 border-b border-surface-container pb-4">{t('system_preferences')}</h3>
          
          <div className="space-y-8">
            
            {/* Dark Mode */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-primary mb-1">{t('dark_mode')}</h4>
                <p className="text-xs text-on-surface-variant">{t('dark_mode_desc')}</p>
              </div>
              <div 
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className={`w-12 h-6 rounded-full flex items-center px-1 cursor-pointer transition-colors ${isDark ? 'bg-secondary' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 rounded-full shadow-sm transition-transform ${isDark ? 'bg-surface-container-lowest transform translate-x-6' : 'bg-surface-container-lowest'}`}></div>
              </div>
            </div>

            {/* Language */}
            <div className="flex items-center justify-between border-t border-surface-container pt-6">
              <div>
                <h4 className="font-bold text-primary mb-1">{t('language')}</h4>
                <p className="text-xs text-on-surface-variant">{t('language_desc')}</p>
              </div>
              <div>
                <select 
                  value={i18n.language.split('-')[0]} 
                  onChange={handleLanguageChange}
                  className="bg-surface-container-low border-2 border-transparent focus:border-secondary text-primary font-bold text-sm rounded-xl px-4 py-3 outline-none"
                >
                  <option value="en">{t('lang_en')}</option>
                  <option value="pt">{t('lang_pt')}</option>
                  <option value="es">{t('lang_es')}</option>
                </select>
              </div>
            </div>

          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-6 pt-8">
          <button 
            onClick={handleSave} 
            disabled={saving || isSaved}
            className={`w-full md:w-auto md:min-w-[240px] py-4 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
              isSaved 
                ? 'bg-secondary text-on-primary shadow-secondary/20'
                : 'bg-primary text-on-primary hover:bg-primary/90'
            } disabled:opacity-70`}
          >
            {isSaved ? (
              <>
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                Alterações salvas!
              </>
            ) : saving ? (
              t('saving')
            ) : (
              t('save_changes')
            )}
          </button>
          
          <button 
            onClick={() => signOut()} 
            className="text-[10px] font-black uppercase tracking-[0.2em] text-error hover:opacity-70 transition-opacity"
          >
            {t('logout')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
