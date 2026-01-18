'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Pricing() {
  const { t, language } = useLanguage();

  const scrollToForm = () => {
    const formSection = document.getElementById('waitlist-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section" id="pricing" aria-labelledby="pricing-headline">
      <div className="container">
        <h2 id="pricing-headline" className="section__headline">
          {t.pricing.sectionHeadline}
        </h2>
        <p className="pricing__info">
          {t.pricing.pricingInfo}
        </p>
        <div className="pricing__grid">
          {t.pricing.plans.map((plan, index) => (
            <article
              key={index}
              className={`pricing-card ${plan.recommended ? 'pricing-card--recommended' : ''}`}
            >
              {plan.recommended && (
                <span className="pricing-card__badge">
                  {language === 'de' ? 'Empfohlen' : 'Recommended'}
                </span>
              )}
              <h3 className="pricing-card__name">{plan.name}</h3>
              <p className="pricing-card__price">
                {plan.price}
                <span className="pricing-card__period">{plan.period}</span>
              </p>
              <ul className="pricing-card__features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="pricing-card__feature">
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="pricing-card__perfect">{plan.perfectFor}</p>
              <button
                className="btn btn--primary"
                onClick={scrollToForm}
                aria-label={`${t.pricing.cta} - ${plan.name}`}
              >
                {t.pricing.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
