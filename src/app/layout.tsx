import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'NurtureAI - AI-Powered Customer Nurturing for E-Commerce',
  description: 'Automatically generate personalized emails, SMS, and social content that keeps customers coming back. Join the waitlist for early access.',
  keywords: 'shopify app, e-commerce, customer nurturing, AI automation, email marketing, SMS marketing',
  authors: [{ name: 'NurtureAI' }],
  openGraph: {
    title: 'NurtureAI - AI-Powered Customer Nurturing for E-Commerce',
    description: 'Automatically generate personalized emails, SMS, and social content that keeps customers coming back.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NurtureAI - AI-Powered Customer Nurturing',
    description: 'Automatically generate personalized emails, SMS, and social content.',
  },
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
