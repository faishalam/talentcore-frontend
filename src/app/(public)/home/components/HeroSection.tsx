'use client';
import { ChevronRight, Crosshair, Flame, Trophy } from 'lucide-react';
import Link from 'next/link';
import StatCard from './heroSection/StatCard';
import { useReveal } from '@/utils/useReveal';
import { useHomePublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function HeroSection() {
  const containerRef = useReveal();
  const { t } = useI18n();

  const { landingHomeData } = useHomePublicContext();
  return (
    <>
      <section
        ref={containerRef}
        className="relative min-h-svh flex items-start lg:items-center overflow-hidden bg-ignite-900 w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-ignite-primary/5 via-transparent to-ignite-900"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-ignite-primary/5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-ignite-accent/5 blur-[120px] rounded-full"></div>

        <div className="absolute top-32 left-8 w-[1px] h-32 bg-gradient-to-b from-ignite-accent/30 to-transparent hidden lg:block"></div>
        <div className="absolute top-32 left-8 w-16 h-[1px] bg-gradient-to-r from-ignite-accent/30 to-transparent hidden lg:block"></div>
        <div className="absolute bottom-12 right-8 w-[1px] h-32 bg-gradient-to-t from-ignite-primary/30 to-transparent hidden lg:block"></div>
        <div className="absolute bottom-12 right-8 w-16 h-[1px] bg-gradient-to-l from-ignite-primary/30 to-transparent hidden lg:block"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-10 md:gap-16 lg:gap-24 items-center w-full py-12 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <div className="space-y-4 w-full">
              <div className="inline-flex items-center space-x-3 px-4 py-2 bg-ignite-800 border border-ignite-accent/20 clip-corner reveal-scale">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-ignite-secondary"></span>
                </span>
                <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.2em]">
                  {t('home.seasonActive')}
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase reveal">
                {landingHomeData?.headlines?.[0]?.title}
              </h1>

              <p className="text-ignite-gray-400 max-w-lg md:max-w-none lg:max-w-lg leading-relaxed text-lg reveal delay-100">
                {landingHomeData?.headlines?.[0]?.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 reveal delay-200">
                <Link
                  href="/career"
                  className="group px-8 py-4 bg-gradient-to-r from-ignite-primary to-ignite-secondary text-ignite-900 clip-corner-lg font-black text-sm uppercase tracking-wider transition-all hover:shadow-lg hover:shadow-ignite-primary/20 flex items-center justify-center space-x-3"
                >
                  <Crosshair size={18} />
                  <span>{t('home.joinAsTalent')}</span>
                  <ChevronRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/foundation"
                  className="px-8 py-4 bg-ignite-800 border border-ignite-700 hover:border-ignite-accent/30 text-white clip-corner-lg font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center space-x-2"
                >
                  <Flame size={16} className="text-ignite-primary" />
                  <span>{t('home.ourMission')}</span>
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block reveal-right delay-200">
              <div className="relative clip-corner-lg overflow-hidden border border-ignite-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={landingHomeData?.headlines?.[0]?.photo_url}
                  alt="Talent Training"
                  className="w-full h-[500px] object-cover opacity-60 hover:opacity-80 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-ignite-900/30 to-transparent"></div>

                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-ignite-secondary rounded-full animate-pulse"></div>
                  <span className="text-ignite-secondary text-[9px] font-black uppercase tracking-widest">
                    {t('home.liveFeed')}
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-ignite-gray-600 text-[9px] font-mono">
                  SYS://TALENTCORE_v3.2
                </div>

                <div className="absolute bottom-8 left-0 right-0 p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Trophy className="text-ignite-accent" size={18} />
                    <span className="text-ignite-accent font-black uppercase tracking-widest text-[10px]">
                      TalentCore
                    </span>
                  </div>
                  <h3 className="text-xl font-black uppercase text-white tracking-tight">
                    {landingHomeData?.headlines?.[0]?.photo_description}
                  </h3>
                </div>
              </div>

              <div className="absolute -bottom-10 -left-8 bg-ignite-800 border border-ignite-accent/20 p-5 clip-corner z-20 glow-pulse max-w-[260px]">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 shrink-0 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center">
                    <Trophy className="text-ignite-900" size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] text-ignite-secondary uppercase font-black tracking-[0.2em]">
                      {t('home.esports')}
                    </p>
                    <p className="text-sm font-black text-white tracking-tight leading-tight line-clamp-2">
                      {t('home.esportsCardTitle')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-8 w-full">
            <div className="reveal delay-100">
              <StatCard
                value={`${landingHomeData?.stats?.total_talents}+`}
                label={t('home.talentsBinaan')}
              />
            </div>
            <div className="reveal delay-200">
              <StatCard value={`${landingHomeData?.stats?.total_games}+`} label={t('home.totalGames')} />
            </div>
            <div className="reveal delay-300">
              <StatCard value={`${landingHomeData?.stats?.total_teams}+`} label={t('home.totalTeams')} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
