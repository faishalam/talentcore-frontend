'use client';
import { Quote } from 'lucide-react';
import { useReveal } from '@/utils/useReveal';
import useFoundationPublicContext from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function FounderQuoteSection() {
  const containerRef = useReveal();
  useFoundationPublicContext();
  const { t } = useI18n();
  return (
    <>
      <section
        ref={containerRef}
        className="relative bg-ignite-900 overflow-hidden w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-ignite-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 text-center md:text-left">
            <div className="flex-shrink-0 relative reveal-left">
              <div className="w-48 h-48 clip-corner-lg overflow-hidden border-2 border-ignite-primary/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    // landingFoundationData?.quote.photo_url ??
                    'https://picsum.photos/seed/founder/200/200'
                  }
                  alt={
                    // landingFoundationData?.quote.quote
                    'Founder'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-ignite-accent clip-corner"></div>
            </div>
            <div className="flex-grow reveal-right delay-100">
              <div className="flex items-center space-x-3 mb-6">
                <Quote size={24} className="text-ignite-primary" />
                <div className="w-12 h-[2px] bg-ignite-primary"></div>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-ignite-gray-100 leading-relaxed mb-8">
                &quot;{t('foundation.founderQuotePart1')}{' '}
                <span className="text-ignite-accent font-black">
                  {t('foundation.founderQuoteHighlight')}
                </span>{' '}
                {t('foundation.founderQuotePart2')}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-[2px] bg-gradient-to-r from-ignite-primary to-transparent"></div>
                <div>
                  <h4 className="text-white font-black text-base uppercase tracking-wide">
                    {t('foundation.founderName')}
                  </h4>
                  <p className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.2em]">
                    {t('foundation.founderTitle')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
