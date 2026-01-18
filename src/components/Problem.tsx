'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Problem() {
  const { t } = useLanguage();

  return (
    <section className="section" aria-labelledby="problem-headline">
      <div className="container">
        <h2 id="problem-headline" className="section__headline">
          {t.problem.sectionHeadline}
        </h2>
        <div className="problem__grid">
          {t.problem.cards.map((card, index) => (
            <article key={index} className="card card--gray">
              <div className="card__icon" aria-hidden="true">{card.icon}</div>
              <h3 className="card__headline">{card.headline}</h3>
              <p className="card__copy">{card.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
