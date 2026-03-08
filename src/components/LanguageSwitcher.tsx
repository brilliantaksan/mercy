import { useTranslation } from 'react-i18next';

export function LanguageSwitcher({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const { i18n } = useTranslation();

  const toggle = () => {
    const next = i18n.language === 'en' ? 'ja' : 'en';
    void i18n.changeLanguage(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      style={style}
      title={i18n.language === 'en' ? '日本語' : 'English'}
      aria-label={i18n.language === 'en' ? 'Switch to Japanese' : 'Switch to English'}
    >
      {i18n.language === 'en' ? 'JP' : 'EN'}
    </button>
  );
}
