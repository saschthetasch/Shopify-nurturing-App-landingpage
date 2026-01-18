'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <div className="nav__container">
        <a href="#" className="nav__brand" aria-label={t.nav.brand}>
          {t.nav.brand}
        </a>
        <div className="nav__toggle" role="group" aria-label="Language selection">
          <button
            className={`nav__toggle-btn ${language === 'en' ? 'nav__toggle-btn--active' : ''}`}
            onClick={() => setLanguage('en')}
            aria-pressed={language === 'en'}
            aria-label="Switch to English"
          >
            EN
          </button>
          <button
            className={`nav__toggle-btn ${language === 'de' ? 'nav__toggle-btn--active' : ''}`}
            onClick={() => setLanguage('de')}
            aria-pressed={language === 'de'}
            aria-label="Switch to German"
          >
            DE
          </button>
        </div>
      </div>
    </nav>
  );
}
