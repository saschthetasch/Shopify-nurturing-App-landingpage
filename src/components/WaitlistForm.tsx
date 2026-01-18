'use client';

import { useState, FormEvent } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface FormData {
  name: string;
  email: string;
  shopName: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

export default function WaitlistForm() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    shopName: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t.form.errorRequired;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.form.errorRequired;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t.form.errorEmail;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Store in localStorage
    const existingEntries = JSON.parse(localStorage.getItem('waitlistEntries') || '[]');
    existingEntries.push({
      ...formData,
      timestamp: new Date().toISOString(),
      language,
    });
    localStorage.setItem('waitlistEntries', JSON.stringify(existingEntries));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', shopName: '' });
  };

  const handleChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <section className="section form-section" id="waitlist-form" aria-labelledby="form-headline">
        <div className="container">
          <div className="waitlist-form">
            <div className="form-success" role="alert" aria-live="polite">
              <div className="form-success__icon" aria-hidden="true">✓</div>
              <p className="form-success__message">{t.form.successMessage}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section form-section" id="waitlist-form" aria-labelledby="form-headline">
      <div className="container">
        <h2 id="form-headline" className="form-section__headline">
          {t.form.headline}
        </h2>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name" className="form-group__label">
              {language === 'de' ? 'Name' : 'Name'} *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className={`form-group__input ${errors.name ? 'form-group__input--error' : ''}`}
              placeholder={t.form.namePlaceholder}
              value={formData.name}
              onChange={handleChange('name')}
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <span id="name-error" className="form-group__error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-group__label">
              {language === 'de' ? 'E-Mail' : 'Email'} *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-group__input ${errors.email ? 'form-group__input--error' : ''}`}
              placeholder={t.form.emailPlaceholder}
              value={formData.email}
              onChange={handleChange('email')}
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span id="email-error" className="form-group__error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="shopName" className="form-group__label">
              {language === 'de' ? 'Shop-Name' : 'Shop Name'}
              <span className="form-group__optional">
                ({language === 'de' ? 'optional' : 'optional'})
              </span>
            </label>
            <input
              type="text"
              id="shopName"
              name="shopName"
              className="form-group__input"
              placeholder={t.form.shopPlaceholder}
              value={formData.shopName}
              onChange={handleChange('shopName')}
            />
          </div>

          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner" aria-hidden="true"></span>
                <span className="sr-only">{language === 'de' ? 'Wird gesendet...' : 'Submitting...'}</span>
              </>
            ) : (
              t.form.submitButton
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
