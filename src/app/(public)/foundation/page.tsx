'use client';
import HeroSection from './components/HeroSection';
import CoreValuesSection from './components/CoreValuesSection';
import TrainingStructureSection from './components/TrainingStructure/TrainingStructureSection';
import VisiMissionSection from './components/VisiMissionSection';
import FounderQuoteSection from './components/FounderQuoteSection';
import useFoundationPublicContext from './hooks';

export default function FoundationPage() {
  const { isLoadingFoundationData } = useFoundationPublicContext();

  if (isLoadingFoundationData) {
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
    <div className="pb-0">
      {/* Hero */}
      <HeroSection />

      {/* Mission & Vision */}
      <VisiMissionSection />

      {/* Core Values */}
      <CoreValuesSection />

      {/* Training Structure */}
      <TrainingStructureSection />

      {/* Founder Quote */}
      <FounderQuoteSection />
    </div>
  );
}
