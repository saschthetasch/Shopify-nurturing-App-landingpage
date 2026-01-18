'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function CTASection() {
  const { t } = useLanguage();

  const scrollToForm = () => {
    const formSection = document.getElementById('waitlist-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section cta-section" aria-labelledby="cta-headline">
      <div className="container">
        <h2 id="cta-headline" className="cta-section__headline">
          {t.cta.headline}
        </h2>
        <p className="cta-section__copy">
          {t.cta.copy}
        </p>
        <button
          className="btn btn--primary btn--large"
          onClick={scrollToForm}
          aria-label={t.cta.button}
        >
          {t.cta.button}
        </button>
      </div>
    </section>
  );
}
