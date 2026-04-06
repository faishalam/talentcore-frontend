import HeroSection from './components/HeroSection';
import CoreValuesSection from './components/CoreValuesSection';
import TrainingStructureSection from './components/TrainingStructure/TrainingStructureSection';
import VisiMissionSection from './components/VisiMissionSection';
import FounderQuoteSection from './components/FounderQuoteSection';

export default function FoundationPage() {
  return (
    <div className="pb-0">
      {/* Hero */}
      <HeroSection />

      {/* Core Values */}
      <CoreValuesSection />

      {/* Training Structure */}
      <TrainingStructureSection />

      {/* Mission & Vision */}
      <VisiMissionSection />

      {/* Founder Quote */}
      <FounderQuoteSection />
    </div>
  );
}
