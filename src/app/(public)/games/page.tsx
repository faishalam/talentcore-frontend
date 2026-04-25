'use client';
import { useReveal } from '@/utils/useReveal';
import useGamesPublicContext from './hooks';
import { BookOpen, Crosshair, Gamepad2, Users } from 'lucide-react';
import Link from 'next/link';
import PublicPagination from '@/components/molecules/public-pagination';
import CInput from '@/components/atoms/input';
import { useI18n } from '@/i18n/I18nProvider';
import Image from 'next/image';
import GameModal from './components/GameModal';

export default function GamesPage() {
  const {
    gamesDataList,
    setPage,
    search,
    handleSearchChange,
    setSelectedGame,
    isLoadingGamesDataList,
  } = useGamesPublicContext();
  const { t } = useI18n();
  const containerRef = useReveal([gamesDataList]);
  return (
    <>
      <GameModal />
      <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

        <div className="relative z-10 py-24">
          {/* Header */}
          <div className="mb-20">
            <div className="flex items-center space-x-3 mb-4 reveal-scale">
              <div className="w-8 h-[2px] bg-ignite-primary"></div>
              <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                {t('games.gameDivisions')}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl italic font-black text-white uppercase tracking-tighter mb-3 reveal">
              {t('games.title1')} <span className="text-ignite-accent">{t('games.title2')}</span>
            </h1>
            <p className="text-ignite-gray-600 max-w-xl reveal delay-100">{t('games.desc')}</p>

            <div className="mt-8 max-w-sm reveal delay-200">
              <CInput
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t('games.searchGames')}
              />
            </div>
          </div>
          {isLoadingGamesDataList ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-2 border-ignite-700 border-t-ignite-primary rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-24">
              {gamesDataList?.data?.map((game, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedGame(game)}
                  className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 items-stretch cursor-pointer group/card`}
                >
                  {/* Image */}
                  <div
                    className={`w-full lg:w-1/2 ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                  >
                    <div className="relative group overflow-hidden border border-ignite-700 hover:border-ignite-primary/30 transition-all h-full">
                      <Image
                        src={game.photo_url}
                        alt={game.name}
                        width={800}
                        height={400}
                        className="w-full h-[300px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-transparent to-transparent"></div>

                      {/* HUD overlays */}
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-1 bg-ignite-900/80 border border-ignite-primary/30 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
                          {t('games.gameLabel')}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4 text-ignite-gray-600 text-[8px] font-mono">
                        No://0{idx + 1}
                      </div>

                      {/* Bottom stats */}
                      <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                        <div className="bg-ignite-900/80 border border-ignite-700 px-3 py-2 clip-corner">
                          <span className="text-[7px] text-ignite-gray-600 font-black uppercase tracking-widest block">
                            {t('games.playersLabel')}
                          </span>
                          {/* <span className="text-sm font-black text-white">{game.players}</span> */}
                        </div>
                        <div className="bg-ignite-900/80 border border-ignite-700 px-3 py-2 clip-corner">
                          <span className="text-[7px] text-ignite-gray-600 font-black uppercase tracking-widest block">
                            {t('games.avgWr')}
                          </span>
                          {/* <span className="text-sm font-black text-ignite-accent">{game.winrate}</span> */}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`w-full lg:w-1/2 flex flex-col justify-center space-y-8 ${idx % 2 === 0 ? 'reveal-right delay-100' : 'reveal-left delay-100'}`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Gamepad2 size={16} className="text-ignite-primary" />
                        <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.2em]">
                          {t('games.divisionPrefix')} 0{idx + 1}
                        </span>
                      </div>
                      <h2 className="text-4xl font-black text-white italic uppercase mb-4 tracking-tight">
                        {game.name}
                      </h2>
                      <p className="text-ignite-gray-400 leading-relaxed">{game.description}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-ignite-accent font-black uppercase tracking-widest text-[10px]">
                          <Users size={14} />
                          <span>{t('games.rolesWeTrain')}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {game.game_roles.map((role, roleIdx) => (
                            <span
                              key={roleIdx}
                              className="px-3 py-1.5 bg-ignite-800 border border-ignite-700 text-[10px] text-ignite-gray-100 font-bold uppercase tracking-wider clip-corner hover:border-ignite-primary/30 transition-colors"
                            >
                              {role.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-ignite-secondary font-black uppercase tracking-widest text-[10px]">
                          <BookOpen size={14} />
                          <span>{t('games.curriculumFocus')}</span>
                        </div>
                        <p className="text-xs text-ignite-gray-600 leading-relaxed">
                          {game.relevance_curriculum}
                        </p>
                      </div>
                    </div>

                    <div className="group inline-flex items-center gap-3 px-6 py-3 bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/40 text-white clip-corner font-bold text-xs uppercase tracking-widest transition-all w-fit">
                      <Crosshair size={14} className="text-ignite-primary" />
                      <span className="italic">
                        {game?.teams?.length} {t('games.teamsLabel')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          \n
          <PublicPagination meta={gamesDataList?.meta} onPageChange={setPage} />
        </div>
      </div>
    </>
  );
}
