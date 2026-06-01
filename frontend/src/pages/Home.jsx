import { useRef } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroTerminal from '../components/HeroTerminal';
import FeaturesGrid from '../components/FeaturesGrid';
import SdksupportTabs from '../components/SdksupportTabs';
import StatsStrip from '../components/StatsStrip';
import PricingCtaSection from '../components/PricingCtaSection';
import Footer from '../components/Footer';

export default function Home() {
  const pricingRef = useRef(null);
  const docsUrl = 'https://docs.hydraauth.dev';

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openDocs = () => {
    window.open(docsUrl, '_blank', 'noopener,noreferrer');
  };

  const openContactSales = () => {
    window.open('mailto:sales@hydraauth.dev', '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen w-full bg-[#0b0d14] flex flex-col"
    >
      <Header
        onDocsClick={openDocs}
        onPricingClick={scrollToPricing}
      />

      <main className="flex-1 flex flex-col pt-[72px]">
        <HeroTerminal
          onGetStarted={scrollToPricing}
          onDocs={openDocs}
        />

        <FeaturesGrid />

        <StatsStrip />

        <SdksupportTabs />

        <div ref={pricingRef}>
          <PricingCtaSection
            onGetStarted={openDocs}
            onContactSales={openContactSales}
          />
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
