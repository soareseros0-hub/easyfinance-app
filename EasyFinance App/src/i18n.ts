import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// the translations
const resources = {
  pt: {
    translation: {
      "profile_settings": "Perfil e Configurações",
      "account_mgmt": "Gestão de Conta",
      "monthly_income": "Renda Mensal Declarada",
      "manage_categories": "Gerenciar Categorias (Em Breve)",
      "system_preferences": "Preferências do Sistema",
      "spending_alerts": "Alertas de Gastos",
      "spending_alerts_desc": "Aviso quando ultrapassar 80% do orçamento",
      "ai_tips": "Dicas de Inteligência Artificial",
      "ai_tips_desc": "Receba sugestões proativas do Mentor",
      "dark_mode": "Modo Escuro",
      "dark_mode_desc": "Mudar tema da interface",
      "language": "Idioma",
      "language_desc": "Será definido automaticamente ou o escolhido abaixo",
      "save_changes": "Salvar Alterações",
      "saving": "Salvando...",
      "logout": "Sair da Conta (Logout)",
      "edit_photo": "Editar Foto",
      "lang_pt": "Português",
      "lang_en": "Inglês",
      "lang_es": "Espanhol",
      // Adicionando placeholders para o resto que pode ser traduzido nas proximas etapas
    }
  },
  en: {
    translation: {
      "profile_settings": "Profile and Settings",
      "account_mgmt": "Account Management",
      "monthly_income": "Declared Monthly Income",
      "manage_categories": "Manage Categories (Coming Soon)",
      "system_preferences": "System Preferences",
      "spending_alerts": "Spending Alerts",
      "spending_alerts_desc": "Warn me when exceeding 80% of budget",
      "ai_tips": "AI Tips",
      "ai_tips_desc": "Receive proactive suggestions from Mentor",
      "dark_mode": "Dark Mode",
      "dark_mode_desc": "Switch interface theme",
      "language": "Language",
      "language_desc": "Will be defined automatically or as chosen below",
      "save_changes": "Save Changes",
      "saving": "Saving...",
      "logout": "Logout",
      "edit_photo": "Edit Photo",
      "lang_pt": "Portuguese",
      "lang_en": "English",
      "lang_es": "Spanish"
    }
  },
  es: {
    translation: {
      "profile_settings": "Perfil y Ajustes",
      "account_mgmt": "Gestión de Cuenta",
      "monthly_income": "Ingreso Mensual Declarado",
      "manage_categories": "Gestionar Categorías (Próximamente)",
      "system_preferences": "Preferencias del Sistema",
      "spending_alerts": "Alertas de Gastos",
      "spending_alerts_desc": "Aviso cuando se supera el 80% del presupuesto",
      "ai_tips": "Consejos Inteligentes (IA)",
      "ai_tips_desc": "Recibir sugerencias activas del Mentor",
      "dark_mode": "Modo Oscuro",
      "dark_mode_desc": "Cambiar el tema de la interfaz",
      "language": "Idioma",
      "language_desc": "Será automático conforme a la región",
      "save_changes": "Guardar Cambios",
      "saving": "Guardando...",
      "logout": "Cerrar Sesión",
      "edit_photo": "Editar Foto",
      "lang_pt": "Portugués",
      "lang_en": "Inglés",
      "lang_es": "Español"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
