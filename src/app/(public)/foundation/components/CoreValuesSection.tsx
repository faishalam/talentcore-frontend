'use client';
import { Heart, Shield, Target } from 'lucide-react';
import ValueCard from './CoreValue/ValueCard';
import { useReveal } from '@/utils/useReveal';
import { useFoundationPublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function CoreValuesSection() {
  const containerRef = useReveal();
  const { landingFoundationData } = useFoundationPublicContext();
  const { t } = useI18n();
  return (
    <>
      <section ref={containerRef} className="relative py-24 bg-ignite-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 reveal">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-ignite-accent"></div>
              <span className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.3em]">
                {t('foundation.ourDna')}
              </span>
              <div className="w-8 h-[2px] bg-ignite-accent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase mb-4 tracking-tight">
              {t('foundation.coreValuesPrefix')} <span className="text-ignite-primary">{t('foundation.coreValuesHighlight')}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="reveal delay-100">
              <ValueCard
                icon={<Heart size={24} />}
                title={`${landingFoundationData?.headline?.core_values?.[0]?.title}`}
                desc={`${landingFoundationData?.headline?.core_values?.[0]?.description}`}
              />
            </div>
            <div className="reveal delay-200">
              <ValueCard
                icon={<Shield size={24} />}
                title={`${landingFoundationData?.headline?.core_values?.[1]?.title}`}
                desc={`${landingFoundationData?.headline?.core_values?.[1]?.description}`}
              />
            </div>
            <div className="reveal delay-300">
              <ValueCard
                icon={<Target size={24} />}
                title={`${landingFoundationData?.headline?.core_values?.[2]?.title}`}
                desc={`${landingFoundationData?.headline?.core_values?.[2]?.description}`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
