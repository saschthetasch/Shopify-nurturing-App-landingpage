'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFaq(index);
    }
  };

  return (
    <section className="section section--gray" id="faq" aria-labelledby="faq-headline">
      <div className="container">
        <h2 id="faq-headline" className="section__headline">
          {t.faq.sectionHeadline}
        </h2>
        <div className="faq__list" role="list">
          {t.faq.items.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'faq-item--open' : ''}`}
              role="listitem"
            >
              <button
                className="faq-item__question"
                onClick={() => toggleFaq(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span>{item.question}</span>
                <span className="faq-item__icon" aria-hidden="true">+</span>
              </button>
              <div
                id={`faq-answer-${index}`}
                className="faq-item__answer"
                role="region"
                aria-labelledby={`faq-question-${index}`}
                aria-hidden={openIndex !== index}
              >
                <p className="faq-item__answer-content">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
