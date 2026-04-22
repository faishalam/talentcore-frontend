'use client';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import CtaSection from './components/CtaSection';
import PartnerSection from './components/PartnerSection';
import FaqSection from './components/FaqSection';
import HighlightsSection from './components/HighlightsSection';
import useHomePublicContext from './hooks';

export default function HomePage() {
  const { isLoadingHomeData } = useHomePublicContext();
  if (isLoadingHomeData) {
    return (
      <div className="flex items-center justify-center h-screen">
        <svg
          className="animate-spin h-10 w-10 text-ignite-primary"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          ></path>
        </svg>
      </div>
    );
  }
  return (
    <>
      <div className="space-y-0 pb-0 -mt-[40px]">
        {/* Hero Section */}
        <HeroSection />
        {/* Features */}
        <FeaturesSection />
        {/* Active Players
        <ActivePlayerSection /> */}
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
