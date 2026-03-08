import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ja from './locales/ja.json';

const resources = { en: { translation: en }, ja: { translation: ja } };

const savedLanguage =
  typeof window === 'undefined' ? 'en' : window.localStorage.getItem('mercy-lang') ?? 'en';

void i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (language) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('mercy-lang', language);
  }
});

export default i18n;
