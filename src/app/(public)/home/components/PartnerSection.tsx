'use client';
import { useReveal } from '@/utils/useReveal';
import { useHomePublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function PartnerSection() {
  const containerRef = useReveal();
  const { landingHomeData } = useHomePublicContext();
  const { t } = useI18n();
  return (
    <section ref={containerRef} className="pt-24 w-screen -mx-[calc(50vw-50%)] overflow-hidden">
      <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-8 text-center reveal-fade">
        {t('home.trustedByGlobal')}
      </p>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ignite-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ignite-900 to-transparent z-10" />

        <div className="flex animate-marquee whitespace-nowrap opacity-40 grayscale hover:opacity-60 transition-opacity duration-500">
          {[...(landingHomeData?.sponsors ?? []), ...(landingHomeData?.sponsors ?? [])].map(
            (brand, i) => (
              <span
                key={`${brand.id}-${i}`}
                className="mx-8 md:mx-12 text-2xl font-black text-white italic tracking-tighter inline-block"
              >
                {brand?.name}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
