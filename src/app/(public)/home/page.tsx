import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import CtaSection from './components/CtaSection';
import PartnerSection from './components/PartnerSection';
import FaqSection from './components/FaqSection';
import HighlightsSection from './components/HighlightsSection';
import ActivePlayerSection from './components/ActivePlayerSection';

export default function HomePage() {
  return (
    <>
      <div className="space-y-0 pb-0 -mt-[40px]">
        {/* Hero Section */}
        <HeroSection />

        {/* Features */}
        <FeaturesSection />

        {/* Active Players */}
        <ActivePlayerSection />

        {/* Highlights */}
        <HighlightsSection />

        {/* Partner Section */}
        <PartnerSection />

        {/* FAQ */}
        <FaqSection />

        {/* CTA */}
        <CtaSection />
      </div>
    </>
  );
}
