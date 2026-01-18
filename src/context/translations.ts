export type Language = 'en' | 'de';

export interface Translations {
  nav: {
    brand: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  problem: {
    sectionHeadline: string;
    cards: Array<{
      icon: string;
      headline: string;
      copy: string;
    }>;
  };
  solution: {
    sectionHeadline: string;
    introCopy: string;
    features: Array<{
      icon: string;
      headline: string;
      copy: string;
    }>;
  };
  socialProof: {
    sectionHeadline: string;
    testimonials: Array<{
      quote: string;
      name: string;
      role: string;
    }>;
  };
  howItWorks: {
    sectionHeadline: string;
    steps: Array<{
      icon: string;
      headline: string;
      copy: string;
    }>;
  };
  pricing: {
    sectionHeadline: string;
    pricingInfo: string;
    plans: Array<{
      name: string;
      price: string;
      period: string;
      features: string[];
      perfectFor: string;
      recommended?: boolean;
    }>;
    cta: string;
  };
  cta: {
    headline: string;
    copy: string;
    button: string;
  };
  form: {
    headline: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    shopPlaceholder: string;
    submitButton: string;
    successMessage: string;
    errorRequired: string;
    errorEmail: string;
  };
  faq: {
    sectionHeadline: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  footer: {
    about: {
      title: string;
      description: string;
    };
    links: {
      title: string;
      items: Array<{
        label: string;
        href: string;
      }>;
    };
    contact: {
      title: string;
      email: string;
      social: string;
    };
    copyright: string;
    questionsHeadline: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      brand: 'NurtureAI',
    },
    hero: {
      headline: 'Your customers buy once. Let\'s change that.',
      subheadline: 'AI-generated emails, SMS, and social posts that bring customers back. Automatically. No manual work.',
      cta: 'Join Waitlist',
    },
    problem: {
      sectionHeadline: 'The problem every e-commerce brand has',
      cards: [
        {
          icon: '📧',
          headline: 'Your customers forget you',
          copy: 'After the purchase, they hear nothing. They buy from competitors.',
        },
        {
          icon: '⏱️',
          headline: 'Content creation is time-consuming',
          copy: 'Every email, every social post needs to be written manually. Hours and hours.',
        },
        {
          icon: '💰',
          headline: 'Your customer lifetime value is low',
          copy: 'Only 20% of your customers buy a second time. The potential is 60%+.',
        },
      ],
    },
    solution: {
      sectionHeadline: 'The solution: Intelligent customer automation',
      introCopy: 'Our AI analyzes your store and automatically generates personalized emails, SMS, and social media posts. Based on your customers\' behavior. Everything runs in the background. You do nothing.',
      features: [
        {
          icon: '🤖',
          headline: 'Post-Purchase Automation',
          copy: 'After every purchase, 2-3 personalized follow-ups go out automatically. Thank you, upsell, review request.',
        },
        {
          icon: '🛒',
          headline: 'Abandoned Cart Recovery',
          copy: 'Customers who don\'t complete checkout? Automatic reminders bring them back. 30% higher conversion.',
        },
        {
          icon: '📱',
          headline: 'Social Media Content',
          copy: '10+ Instagram posts, TikToks, and Reels per month. Automatically generated based on your products.',
        },
        {
          icon: '📊',
          headline: 'Data-driven',
          copy: 'Every message is personalized based on customer data, purchase history, and behavior.',
        },
      ],
    },
    socialProof: {
      sectionHeadline: 'Trusted by e-commerce brands',
      testimonials: [
        {
          quote: 'We increased our customer lifetime value by 45% in 3 months. The automated emails are better than anything we wrote manually.',
          name: 'Sarah M.',
          role: 'Shop Owner',
        },
        {
          quote: 'Finally, I have time for other things. The AI handles all follow-ups. My repeat purchase rate went from 15% to 38%.',
          name: 'Marco K.',
          role: 'Founder',
        },
        {
          quote: 'This isn\'t just an app. It\'s a game-changer for my store. I should have started this years ago.',
          name: 'Lisa T.',
          role: 'E-Commerce Manager',
        },
      ],
    },
    howItWorks: {
      sectionHeadline: 'How it works',
      steps: [
        {
          icon: '🔗',
          headline: 'Connect your Shopify store',
          copy: 'Simply install our app. No complicated integrations.',
        },
        {
          icon: '⚙️',
          headline: 'Choose your automation flows',
          copy: 'Post-purchase, abandoned cart, social media, win-back campaigns. Or create your own.',
        },
        {
          icon: '✨',
          headline: 'The AI takes over',
          copy: 'Our agents automatically generate content. Personalized, optimized, ready to send.',
        },
        {
          icon: '📈',
          headline: 'Watch your business grow',
          copy: 'Higher repeat purchase rate, better customer lifetime value, more revenue. Automatically.',
        },
      ],
    },
    pricing: {
      sectionHeadline: 'Simple, transparent pricing',
      pricingInfo: 'Start with the free version. Upgrade later as you grow. No hidden fees. No contracts.',
      plans: [
        {
          name: 'Starter',
          price: '$29',
          period: '/month',
          features: [
            '250 credits/month',
            'Post-purchase automation',
            'Abandoned cart recovery',
          ],
          perfectFor: 'Perfect for: Small shops (30-50 orders/month)',
        },
        {
          name: 'Professional',
          price: '$79',
          period: '/month',
          features: [
            '1,000 credits/month',
            'Everything in Starter +',
            'Social media content',
            'Win-back campaigns',
          ],
          perfectFor: 'Perfect for: Medium shops (100-200 orders/month)',
          recommended: true,
        },
        {
          name: 'Business',
          price: '$199',
          period: '/month',
          features: [
            '5,000 credits/month',
            'Everything in Professional +',
            'Custom automation flows',
            'Priority support',
          ],
          perfectFor: 'Perfect for: Large shops (400+ orders/month)',
        },
      ],
      cta: 'Join Waitlist',
    },
    cta: {
      headline: 'Ready to bring your customers back?',
      copy: 'We\'re not live yet, but you can join the waitlist now. The first 100 customers get 50% off the first year.',
      button: 'Yes, add me to the waitlist',
    },
    form: {
      headline: 'Sign up. We\'ll let you know when we launch.',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your@email.com',
      shopPlaceholder: 'Your shop name',
      submitButton: 'Add me to the waitlist',
      successMessage: 'Thanks! You\'re on the waitlist. We\'ll email you when we launch.',
      errorRequired: 'This field is required',
      errorEmail: 'Please enter a valid email address',
    },
    faq: {
      sectionHeadline: 'Frequently asked questions',
      items: [
        {
          question: 'How much does it cost?',
          answer: 'We have transparent pricing starting at $29/month. You only pay for what you use. No setup fees, no hidden charges.',
        },
        {
          question: 'Can I connect it to my Shopify store?',
          answer: 'Yes! We\'re a Shopify app. Installation takes 2 minutes.',
        },
        {
          question: 'How good is the AI-generated content quality?',
          answer: 'Very good. Our AI is trained on thousands of successful e-commerce campaigns. The quality is better than manually written copy.',
        },
        {
          question: 'Can I edit the generated content?',
          answer: 'Yes, you can edit and customize everything before sending.',
        },
        {
          question: 'How long until I see results?',
          answer: 'First results after 1-2 weeks. Significant improvement after 4-6 weeks.',
        },
        {
          question: 'What happens to my data?',
          answer: 'Your data is safe. We follow GDPR and have enterprise-grade security.',
        },
      ],
    },
    footer: {
      about: {
        title: 'About',
        description: 'NurtureAI helps e-commerce brands increase customer lifetime value through AI-powered automation.',
      },
      links: {
        title: 'Links',
        items: [
          { label: 'Home', href: '#' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Privacy Policy', href: '#' },
        ],
      },
      contact: {
        title: 'Contact',
        email: 'hello@nurtureai.app',
        social: '@nurtureai',
      },
      copyright: '© 2026 NurtureAI. All rights reserved.',
      questionsHeadline: 'Still have questions?',
    },
  },
  de: {
    nav: {
      brand: 'NurtureAI',
    },
    hero: {
      headline: 'Deine Kunden kaufen nur einmal? Das ändern wir.',
      subheadline: 'Automatisierte KI-generierte E-Mails, SMS und Social Posts die Kunden zum Wiederkaufen bringen. Ohne manuelle Arbeit.',
      cta: 'Auf Warteliste',
    },
    problem: {
      sectionHeadline: 'Das Problem, das jeder E-Commerce hat',
      cards: [
        {
          icon: '📧',
          headline: 'Deine Kunden vergessen dich',
          copy: 'Nach dem Kauf hören sie nichts mehr von dir. Sie kaufen bei der Konkurrenz.',
        },
        {
          icon: '⏱️',
          headline: 'Content-Erstellung ist zeitfressend',
          copy: 'Jede E-Mail, jeder Social Post muss manuell geschrieben werden. Stunden für Stunden.',
        },
        {
          icon: '💰',
          headline: 'Dein Customer Lifetime Value ist niedrig',
          copy: 'Nur 20% deiner Kunden kaufen ein zweites Mal. Das Potenzial liegt bei 60%+.',
        },
      ],
    },
    solution: {
      sectionHeadline: 'Die Lösung: Intelligente Customer Automation',
      introCopy: 'Unsere KI analysiert deinen Shop und generiert automatisch personalisierte E-Mails, SMS und Social Media Posts. Basierend auf dem Verhalten deiner Kunden. Alles läuft im Hintergrund. Du musst nichts machen.',
      features: [
        {
          icon: '🤖',
          headline: 'Post-Purchase Automation',
          copy: 'Nach jedem Kauf gehen automatisch 2-3 personalisierte Follow-up-Nachrichten raus. Danke, Upsell, Review-Request.',
        },
        {
          icon: '🛒',
          headline: 'Abandoned Cart Recovery',
          copy: 'Kunden, die den Warenkorb nicht abschließen? Automatische Erinnerungen bringen sie zurück. 30% höhere Conversion.',
        },
        {
          icon: '📱',
          headline: 'Social Media Content',
          copy: '10+ Instagram Posts, TikToks und Reels pro Monat. Automatisch generiert, basierend auf deinen Produkten.',
        },
        {
          icon: '📊',
          headline: 'Daten-getrieben',
          copy: 'Jede Nachricht wird personalisiert basierend auf Kundendaten, Kaufhistorie und Verhalten.',
        },
      ],
    },
    socialProof: {
      sectionHeadline: 'Vertraut von E-Commerce Shops',
      testimonials: [
        {
          quote: 'Wir haben unseren Customer Lifetime Value in 3 Monaten um 45% erhöht. Die automatisierten Emails sind besser als alles, was wir manuell geschrieben haben.',
          name: 'Sarah M.',
          role: 'Shop Owner',
        },
        {
          quote: 'Endlich habe ich Zeit für andere Dinge. Die KI kümmert sich um alle Follow-ups. Meine Repeat-Purchase-Rate ist von 15% auf 38% gestiegen.',
          name: 'Marco K.',
          role: 'Founder',
        },
        {
          quote: 'Das ist nicht nur eine App. Das ist ein Game-Changer für meinen Shop. Ich hätte das Jahre früher starten sollen.',
          name: 'Lisa T.',
          role: 'E-Commerce Manager',
        },
      ],
    },
    howItWorks: {
      sectionHeadline: 'So funktioniert es',
      steps: [
        {
          icon: '🔗',
          headline: 'Verbinde deinen Shopify Store',
          copy: 'Einfach unsere App installieren. Keine komplizierten Integrationen.',
        },
        {
          icon: '⚙️',
          headline: 'Wähle deine Automation Flows',
          copy: 'Post-Purchase, Abandoned Cart, Social Media, Win-Back Campaigns. Oder erstelle deine eigenen.',
        },
        {
          icon: '✨',
          headline: 'Die KI läuft los',
          copy: 'Unsere Agenten generieren automatisch Inhalte. Personalisiert, optimiert, bereit zum Versand.',
        },
        {
          icon: '📈',
          headline: 'Beobachte dein Business wachsen',
          copy: 'Höhere Repeat-Purchase-Rate, bessere Customer Lifetime Value, mehr Umsatz. Automatisch.',
        },
      ],
    },
    pricing: {
      sectionHeadline: 'Einfache, transparente Preise',
      pricingInfo: 'Starte mit der kostenlosen Version. Upgrade später, wenn du wachsen möchtest. Keine versteckten Gebühren. Kein Vertrag.',
      plans: [
        {
          name: 'Starter',
          price: '$29',
          period: '/Monat',
          features: [
            '250 Credits/Monat',
            'Post-Purchase Automation',
            'Abandoned Cart Recovery',
          ],
          perfectFor: 'Perfekt für: Kleine Shops (30-50 Bestellungen/Monat)',
        },
        {
          name: 'Professional',
          price: '$79',
          period: '/Monat',
          features: [
            '1.000 Credits/Monat',
            'Alles aus Starter +',
            'Social Media Content',
            'Win-Back Campaigns',
          ],
          perfectFor: 'Perfekt für: Mittlere Shops (100-200 Bestellungen/Monat)',
          recommended: true,
        },
        {
          name: 'Business',
          price: '$199',
          period: '/Monat',
          features: [
            '5.000 Credits/Monat',
            'Alles aus Professional +',
            'Custom Automation Flows',
            'Priority Support',
          ],
          perfectFor: 'Perfekt für: Große Shops (400+ Bestellungen/Monat)',
        },
      ],
      cta: 'Auf Warteliste',
    },
    cta: {
      headline: 'Bereit, deine Kunden zum Wiederkaufen zu bringen?',
      copy: 'Wir sind noch nicht live, aber du kannst dich jetzt schon auf die Warteliste setzen. Die ersten 100 Kunden bekommen 50% Rabatt auf das erste Jahr.',
      button: 'Ja, auf Warteliste setzen',
    },
    form: {
      headline: 'Trag dich ein. Wir informieren dich, wenn es losgeht.',
      namePlaceholder: 'Dein Name',
      emailPlaceholder: 'deine@email.de',
      shopPlaceholder: 'Dein Shop Name',
      submitButton: 'Auf Warteliste setzen',
      successMessage: 'Danke! Du bist auf der Warteliste. Wir senden dir eine E-Mail, wenn es losgeht.',
      errorRequired: 'Dieses Feld ist erforderlich',
      errorEmail: 'Bitte gib eine gültige E-Mail-Adresse ein',
    },
    faq: {
      sectionHeadline: 'Häufig gestellte Fragen',
      items: [
        {
          question: 'Wie viel kostet es?',
          answer: 'Wir haben transparente Preise ab $29/Monat. Du zahlst nur für das, was du nutzt. Kein Setup-Fee, keine versteckten Gebühren.',
        },
        {
          question: 'Kann ich es mit meinem Shopify Store verbinden?',
          answer: 'Ja! Wir sind eine Shopify App. Installation dauert 2 Minuten.',
        },
        {
          question: 'Wie gut ist die KI-generierte Content-Qualität?',
          answer: 'Sehr gut. Unsere KI ist trainiert auf tausenden erfolgreichen E-Commerce Kampagnen. Die Qualität ist besser als manuell geschriebene Texte.',
        },
        {
          question: 'Kann ich die generierten Inhalte bearbeiten?',
          answer: 'Ja, du kannst alles vor dem Versand bearbeiten und anpassen.',
        },
        {
          question: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          answer: 'Erste Ergebnisse nach 1-2 Wochen. Signifikante Steigerung nach 4-6 Wochen.',
        },
        {
          question: 'Was passiert mit meinen Daten?',
          answer: 'Deine Daten sind sicher. Wir folgen GDPR und haben Enterprise-Grade Security.',
        },
      ],
    },
    footer: {
      about: {
        title: 'Über uns',
        description: 'NurtureAI hilft E-Commerce Marken, den Customer Lifetime Value durch KI-gestützte Automatisierung zu steigern.',
      },
      links: {
        title: 'Links',
        items: [
          { label: 'Home', href: '#' },
          { label: 'Preise', href: '#pricing' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Datenschutz', href: '#' },
        ],
      },
      contact: {
        title: 'Kontakt',
        email: 'hello@nurtureai.app',
        social: '@nurtureai',
      },
      copyright: '© 2026 NurtureAI. Alle Rechte vorbehalten.',
      questionsHeadline: 'Noch Fragen?',
    },
  },
};
