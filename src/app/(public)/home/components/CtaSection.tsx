'use client';
import NextLink from 'next/link';
import { useReveal } from '@/utils/useReveal';
import { useI18n } from '@/i18n/I18nProvider';

export default function CtaSection() {
  const containerRef = useReveal();
  const { t } = useI18n();
  return (
    <>
      <section ref={containerRef} className="relative py-28 overflow-hidden w-screen -mx-[calc(50vw-50%)]">
        <div className="absolute inset-0 bg-gradient-to-br from-ignite-primary via-ignite-secondary to-ignite-accent"></div>
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="absolute top-8 left-8 w-24 h-24 border border-ignite-900/20 clip-corner-lg"></div>
        <div className="absolute bottom-8 right-8 w-24 h-24 border border-ignite-900/20 clip-corner-lg"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-ignite-900 uppercase tracking-tighter leading-[0.95] mb-8 reveal-scale">
            {t('home.ctaTitle1')}
            <br />
            {t('home.ctaTitle2')}
          </h2>
          <p className="text-ignite-900/70 text-base md:text-lg font-medium mb-10 max-w-xl mx-auto reveal delay-100">
            {t('home.ctaDesc')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 reveal delay-200">
            <NextLink
              href="/career"
              className="px-8 py-4 md:px-10 md:py-5 bg-ignite-900 text-ignite-accent clip-corner-lg font-black uppercase text-sm tracking-widest hover:bg-ignite-800 transition-all shadow-2xl"
            >
              {t('home.ctaApplyNow')}
            </NextLink>
            <NextLink
              href="/foundation"
              className="px-8 py-4 md:px-10 md:py-5 bg-transparent border-2 border-ignite-900/30 text-ignite-900 clip-corner-lg font-black uppercase text-sm tracking-widest hover:bg-ignite-900/10 transition-all"
            >
              {t('home.ctaLearnMore')}
            </NextLink>
          </div>
        </div>
      </section>
    </>
  );
}
