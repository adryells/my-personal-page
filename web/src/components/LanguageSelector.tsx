import { useTranslation } from 'react-i18next';
import styles from './LanguageSelector.module.css';

const LANGUAGES = [
  { code: 'en', label: 'EN', flag: '/assets/flags/us.png', alt: 'English' },
  { code: 'pt', label: 'PT', flag: '/assets/flags/br.png', alt: 'Português' },
  { code: 'es', label: 'ES', flag: '/assets/flags/es.webp', alt: 'Español' },
] as const;

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const currentIndex = Math.max(
    0,
    LANGUAGES.findIndex((l) => l.code === i18n.language)
  );
  const current = LANGUAGES[currentIndex];
  const next = LANGUAGES[(currentIndex + 1) % LANGUAGES.length];

  const toggleLanguage = () => {
    i18n.changeLanguage(next.code);
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={styles.langButton}
      aria-label={`Language: ${current.alt}. Switch to ${next.alt}`}
      title={`Switch to ${next.alt}`}
    >
      <img
        src={current.flag}
        alt=""
        width={18}
        height={18}
        className={styles.flag}
        aria-hidden="true"
      />
      <span className={styles.code}>{current.label}</span>
    </button>
  );
};

export default LanguageSelector;
