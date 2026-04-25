'use client';
import { Globe, ShieldCheck, Target } from 'lucide-react';
import FeatureCard from './featuresSection/FeatureCard';
import { useReveal } from '@/utils/useReveal';
import { useHomePublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';
import { pickI18n } from '@/utils/pickI18n';

export default function FeaturesSection() {
  const { landingHomeData } = useHomePublicContext();
  const { t, locale } = useI18n();
  const containerRef = useReveal([landingHomeData?.advantage]);
  return (
    <>
      <section
        ref={containerRef}
        className="relative py-24 overflow-hidden bg-ignite-900 -mx-[calc(50vw-50%)] w-screen"
      >
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-4 reveal-scale">
                <div className="w-8 h-[2px] bg-ignite-primary"></div>
                <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                  {t('home.whyChooseUs')}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl italic font-black text-white uppercase tracking-tight reveal">
                {landingHomeData?.advantage?.title}
              </h2>
            </div>
            <p className="text-ignite-gray-600 max-w-md text-sm leading-relaxed reveal delay-100">
              {landingHomeData?.advantage?.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <div className="reveal delay-100 flex">
              <FeatureCard
                icon={<Target size={24} />}
                title={pickI18n(landingHomeData?.advantage?.items?.[0]?.title, locale) ?? ''}
                desc={pickI18n(landingHomeData?.advantage?.items?.[0]?.description, locale) ?? ''}
                index={1}
              />
            </div>
            <div className="reveal delay-200 flex">
              <FeatureCard
                icon={<ShieldCheck size={24} />}
                title={pickI18n(landingHomeData?.advantage?.items?.[1]?.title, locale) ?? ''}
                desc={pickI18n(landingHomeData?.advantage?.items?.[1]?.description, locale) ?? ''}
                index={2}
              />
            </div>
            <div className="reveal delay-300 flex">
              <FeatureCard
                icon={<Globe size={24} />}
                title={pickI18n(landingHomeData?.advantage?.items?.[2]?.title, locale) ?? ''}
                desc={pickI18n(landingHomeData?.advantage?.items?.[2]?.description, locale) ?? ''}
                index={3}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
