'use client';
import { Award, Rocket } from 'lucide-react';
import { useReveal } from '@/utils/useReveal';
import useFoundationPublicContext from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';
import { pickI18n } from '@/utils/pickI18n';

export default function VisiMissionSection() {
  const containerRef = useReveal();
  const { landingFoundationData } = useFoundationPublicContext();
  const { t, locale } = useI18n();
  return (
    <>
      <section ref={containerRef} className="relative pt-24 bg-ignite-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-ignite-accent/5 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 reveal">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-ignite-primary"></div>
              <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                {t('foundation.ourLabel')}
              </span>
              <div className="w-8 h-[2px] bg-ignite-primary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl italic font-black text-white uppercase mb-4 tracking-tight">
              {t('foundation.vissionMissionPrefix')}{' '}
              <span className="text-ignite-accent">{t('foundation.vissionMissionHighlight')}</span>
            </h2>
          </div>
          {/* border pembatas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Mission */}
            <div className="bg-ignite-800 border border-ignite-700 p-8 md:p-10 relative overflow-hidden group hover:border-ignite-primary/30 transition-all reveal-left flex flex-col">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-ignite-primary via-ignite-primary/30 to-transparent"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-ignite-primary/10 clip-corner flex items-center justify-center text-ignite-primary">
                  <Rocket size={20} />
                </div>
                <h3 className="text-xs font-black text-ignite-primary uppercase tracking-[0.2em]">
                  {t('foundation.ourMission')}
                </h3>
              </div>
              <p className="text-ignite-gray-100 text-lg leading-relaxed">
                {pickI18n(landingFoundationData?.headline?.mission, locale)}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-ignite-800 border border-ignite-700 p-8 md:p-10 relative overflow-hidden group hover:border-ignite-accent/30 transition-all reveal-right delay-100 flex flex-col">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-ignite-accent via-ignite-accent/30 to-transparent"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-ignite-accent/10 clip-corner flex items-center justify-center text-ignite-accent">
                  <Award size={20} />
                </div>
                <h3 className="text-xs font-black text-ignite-accent uppercase tracking-[0.2em]">
                  {t('foundation.ourVision')}
                </h3>
              </div>
              <p className="text-ignite-gray-100 text-lg leading-relaxed">
                {pickI18n(landingFoundationData?.headline?.vision, locale)}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-16 w-screen -mx-[calc(50vw-50%)]">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-ignite-accent/40 to-transparent" />
        </div>
      </section>
    </>
  );
}
