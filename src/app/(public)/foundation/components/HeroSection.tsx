'use client';
import { useReveal } from '@/utils/useReveal';
import { useFoundationPublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';
import { pickI18n } from '@/utils/pickI18n';

export default function HeroSection() {
  const containerRef = useReveal();
  const { landingFoundationData } = useFoundationPublicContext();
  const { t, locale } = useI18n();
  return (
    <>
      <section
        ref={containerRef}
        className="relative py-24 border-b border-ignite-700 overflow-hidden w-screen -mx-[calc(50vw-50%)]"
      >
        {/* Background photo */}
        {landingFoundationData?.headline?.photo_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={landingFoundationData.headline.photo_url}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-ignite-900/80"></div>
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-ignite-primary/5 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-3 mb-6 reveal-scale">
              <div className="w-8 h-[2px] bg-ignite-primary"></div>
              <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                {t('foundation.aboutLabel')}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl italic font-black text-white uppercase leading-[0.95] tracking-tighter mb-8 reveal">
              {t('foundation.aboutTitle')}
              <br />
              <span className="text-ignite-accent">{t('foundation.aboutTitleHighlight')}</span>
            </h1>
            <p className="text-lg text-ignite-gray-400 leading-relaxed mb-12 max-w-2xl reveal delay-100">
              {pickI18n(landingFoundationData?.headline?.description, locale)}
            </p>

            {/* Stats row */}
            {/* <div className="flex flex-wrap gap-4 sm:gap-6">
              {[
                { value: '2021', label: t('foundation.founded') },
                { value: 'Jakarta', label: t('foundation.headquarters') },
                { value: '5,000+', label: t('foundation.studentsTrained') },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`bg-ignite-900 border border-ignite-700 px-6 py-4 clip-corner reveal ${['delay-100', 'delay-200', 'delay-300'][idx]}`}
                >
                  <p className="text-2xl font-black text-white tracking-tight mb-0.5">
                    {stat.value}
                  </p>
                  <p className="text-[8px] text-ignite-primary uppercase tracking-[0.2em] font-black">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
}
