'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  const scrollToForm = () => {
    const formSection = document.getElementById('waitlist-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" aria-labelledby="hero-headline">
      <div className="hero__content">
        <h1 id="hero-headline" className="hero__headline">
          {t.hero.headline}
        </h1>
        <p className="hero__subheadline">
          {t.hero.subheadline}
        </p>
        <button
          className="btn btn--primary btn--large"
          onClick={scrollToForm}
          aria-label={t.hero.cta}
        >
          {t.hero.cta}
        </button>
      </div>
    </section>
  );
}
