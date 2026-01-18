'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function SocialProof() {
  const { t } = useLanguage();

  return (
    <section className="section" aria-labelledby="social-proof-headline">
      <div className="container">
        <h2 id="social-proof-headline" className="section__headline">
          {t.socialProof.sectionHeadline}
        </h2>
        <div className="testimonials__grid">
          {t.socialProof.testimonials.map((testimonial, index) => (
            <article key={index} className="card card--gray testimonial">
              <div className="testimonial__stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="testimonial__quote">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <p className="testimonial__author">{testimonial.name}</p>
              <p className="testimonial__role">{testimonial.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
