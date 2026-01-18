'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__section">
            <h3 className="footer__section-title">{t.footer.about.title}</h3>
            <p className="footer__description">{t.footer.about.description}</p>
          </div>

          <div className="footer__section">
            <h3 className="footer__section-title">{t.footer.links.title}</h3>
            <ul className="footer__links">
              {t.footer.links.items.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__section-title">{t.footer.contact.title}</h3>
            <div className="footer__contact-item">
              <span aria-hidden="true">📧</span>
              <a href={`mailto:${t.footer.contact.email}`}>{t.footer.contact.email}</a>
            </div>
            <div className="footer__contact-item">
              <span aria-hidden="true">📱</span>
              <span>{t.footer.contact.social}</span>
            </div>
          </div>
        </div>

        <div className="footer__copyright">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
