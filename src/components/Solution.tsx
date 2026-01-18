'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Solution() {
  const { t } = useLanguage();

  return (
    <section className="section section--gray" aria-labelledby="solution-headline">
      <div className="container">
        <h2 id="solution-headline" className="section__headline">
          {t.solution.sectionHeadline}
        </h2>
        <p className="solution__intro">
          {t.solution.introCopy}
        </p>
        <div className="solution__grid">
          {t.solution.features.map((feature, index) => (
            <article key={index} className="card">
              <div className="card__icon" aria-hidden="true">{feature.icon}</div>
              <h3 className="card__headline">{feature.headline}</h3>
              <p className="card__copy">{feature.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
