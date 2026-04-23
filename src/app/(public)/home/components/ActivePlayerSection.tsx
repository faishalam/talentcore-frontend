'use client';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';
import { useI18n } from '@/i18n/I18nProvider';

export default function ActivePlayerSection() {
  const containerRef = useReveal();
  const { t } = useI18n();
  return (
    <>
      <section
        ref={containerRef}
        className="relative bg-ignite-800 py-24 overflow-hidden w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center space-x-3 mb-4 reveal-scale">
            <div className="w-8 h-[2px] bg-ignite-accent"></div>
            <span className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.3em]">
              {t('home.activePlayerProfiles')}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <h2 className="text-4xl font-black text-white uppercase tracking-tight reveal">
              {t('home.topPerformers')}
            </h2>
            <Link
              href="/roster"
              className="flex items-center text-ignite-primary text-xs font-bold uppercase tracking-widest hover:text-ignite-accent transition-colors"
            >
              {t('home.viewFullRoster')} <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'ZEPHYR',
                role: 'Duelist',
                kd: '2.1',
                wr: '72%',
                img: 'https://picsum.photos/seed/p1/400/500',
              },
              {
                name: 'IGNIS',
                role: 'Controller',
                kd: '2.1',
                wr: '72%',
                img: 'https://picsum.photos/seed/p2/400/500',
              },
              {
                name: 'VOLT',
                role: 'Sentinel',
                kd: '2.0',
                wr: '72%',
                img: 'https://picsum.photos/seed/p3/400/500',
              },
            ].map((player, idx) => (
              <div
                key={idx}
                className={`group relative overflow-hidden bg-ignite-900 border border-ignite-700 hover:border-ignite-primary/40 transition-all hover-lift reveal ${['delay-100', 'delay-200', 'delay-300'][idx]}`}
              >
                <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={player.img}
                    alt={player.name}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-ignite-900/20 to-transparent"></div>
                  <div className="absolute top-3 left-3 px-2 py-1 bg-ignite-900/80 border border-ignite-primary/30 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
                    {player.role}
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3 text-glow">
                    {player.name}
                  </h3>
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest block">
                        {t('home.kdRatio')}
                      </span>
                      <span className="text-lg font-black text-ignite-accent">{player.kd}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest block">
                        {t('home.winRate')}
                      </span>
                      <span className="text-lg font-black text-ignite-accent">{player.wr}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
