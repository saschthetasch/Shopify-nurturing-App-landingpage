'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="section section--gray" aria-labelledby="how-it-works-headline">
      <div className="container">
        <h2 id="how-it-works-headline" className="section__headline">
          {t.howItWorks.sectionHeadline}
        </h2>
        <div className="steps">
          {t.howItWorks.steps.map((step, index) => (
            <article key={index} className="step">
              <div className="step__number" aria-hidden="true">{index + 1}</div>
              <div className="step__icon" aria-hidden="true">{step.icon}</div>
              <h3 className="step__headline">{step.headline}</h3>
              <p className="step__copy">{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
