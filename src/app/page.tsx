import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import SocialProof from '@/components/SocialProof';
import HowItWorks from '@/components/HowItWorks';
import Pricing from '@/components/Pricing';
import CTASection from '@/components/CTASection';
import WaitlistForm from '@/components/WaitlistForm';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />
        <Problem />
        <Solution />
        <SocialProof />
        <HowItWorks />
        <Pricing />
        <CTASection />
        <WaitlistForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
