'use client';

import { useReveal } from '@/utils/useReveal';
import PublicPagination from '@/components/molecules/public-pagination';
import useRoasterPublicContext from './hooks';
import PlayerCard from './components/PlayerCard';
import PlayerModal from './components/PlayerModal';
import CAutoComplete from '@/components/atoms/auto-complete';
import CInput from '@/components/atoms/input';
import { useI18n } from '@/i18n/I18nProvider';

export default function Page() {
  const {
    talentDataList,
    setPage,
    search,
    handleSearchChange,
    setFilter,
    filter,
    gameDataList,
    isLoadingTalentDataList,
  } = useRoasterPublicContext();
  const { t } = useI18n();
  const containerRef = useReveal([talentDataList]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 py-24">
        {/* Header */}
        <div className="mb-16 reveal">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-[2px] bg-ignite-accent"></div>
            <span className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.3em]">
              {t('roaster.teamRoster')}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="w-full">
              <h1 className="text-5xl italic md:text-7xl font-black text-white uppercase tracking-tighter mb-3">
                {t('roaster.title1')}{' '}
                <span className="text-ignite-accent">{t('roaster.title2')}</span>
              </h1>
              <p className="text-ignite-gray-600 max-w-xl">{t('roaster.desc')}</p>
            </div>
          </div>

          <div className="w-full flex gap-4 mt-8">
            <CInput
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t('roaster.searchRoster')}
            />
            <CAutoComplete
              options={
                gameDataList?.data?.map((game) => ({
                  value: game.name,
                  label: game.name,
                })) || []
              }
              showClearButton
              className="w-full"
              getOptionLabel={(option) => (option as { label: string }).label}
              isOptionEqualToValue={(option, value) =>
                (option as { value: string }).value === (value as { value: string }).value
              }
              value={filter?.game ? { value: filter.game, label: filter.game } : null}
              onChange={(_, selected) => {
                setFilter({
                  ...filter,
                  game: selected ? (selected as { value: string }).value : null,
                });
              }}
              placeholder={t('roaster.selectGame')}
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoadingTalentDataList ? (
            <div className="col-span-full flex justify-center py-20">
              <div className="w-10 h-10 border-2 border-ignite-700 border-t-ignite-primary rounded-full animate-spin" />
            </div>
          ) : (
            <PlayerCard />
          )}
        </div>

        {/* Pagination */}
        <PublicPagination meta={talentDataList?.meta} onPageChange={setPage} />

        {/* Modal */}
        <PlayerModal />
      </div>
    </div>
  );
}
