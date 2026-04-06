'use client';
import { Globe, ShieldCheck, Target } from 'lucide-react';
import FeatureCard from './featuresSection/FeatureCard';
import { useReveal } from '@/utils/useReveal';

export default function FeaturesSection() {
  const containerRef = useReveal();
  return (
    <>
      <section ref={containerRef} className="relative bg-[#0A0A0A] py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-4 reveal-scale">
                <div className="w-8 h-[2px] bg-[#FF6B00]"></div>
                <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.3em]">
                  Why Choose Us
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight reveal">
                THE TALENTCORE
                <br />
                <span className="text-[#F5E600]">ADVANTAGE</span>
              </h2>
            </div>
            <p className="text-[#666] max-w-md text-sm leading-relaxed reveal delay-100">
              We don&apos;t just find players — we build professionals. Our ecosystem is designed to
              nurture talent from the ground up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="reveal delay-100">
              <FeatureCard
                icon={<Target size={24} />}
                title="Professional Curriculum"
                desc="Structured training programs from Basic to Pro levels, led by industry veterans and ex-professionals."
                index={1}
              />
            </div>
            <div className="reveal delay-200">
              <FeatureCard
                icon={<ShieldCheck size={24} />}
                title="Talent Welfare"
                desc="Priority on physical health, mental wellbeing, and sustainable career development for all our athletes."
                index={2}
              />
            </div>
            <div className="reveal delay-300">
              <FeatureCard
                icon={<Globe size={24} />}
                title="Global Pipeline"
                desc="Direct pathways to top-tier organizations and professional leagues across Asia and beyond."
                index={3}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
