'use client';

import { Calendar, Clock, Swords } from 'lucide-react';
import Image from 'next/image';
import useMatchesPublicContext from '../../hooks';
import PublicPagination from '@/components/molecules/public-pagination';
import { TLandingMatchListItem } from '@/services/landing/types';
import { useReveal } from '@/utils/useReveal';
import { useI18n } from '@/i18n/I18nProvider';

function formatMatchDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatMatchTime(dateStr: string) {
  return (
    new Date(dateStr).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }) + ' WIB'
  );
}

function MatchListCard({ match }: { match: TLandingMatchListItem }) {
  const { t } = useI18n();
  const isLive = match.status === 'live';
  const isUpcoming = match.status === 'upcoming';
  const isPast = match.status === 'past';
  const hasScore = match.score_us !== null && match.score_opponent !== null;
  const won = hasScore ? (match.score_us ?? 0) > (match.score_opponent ?? 0) : false;
  const statusLabel =
    match.status === 'live'
      ? t('matches.statusLive')
      : match.status === 'upcoming'
        ? t('matches.statusUpcoming')
        : match.status === 'past'
          ? t('matches.statusPast')
          : match.status;

  return (
    <div
      className={`relative bg-ignite-800 border overflow-hidden transition-all group hover-lift ${
        isLive
          ? 'border-ignite-secondary/40 glow-pulse'
          : 'border-ignite-700 hover:border-ignite-primary/30'
      }`}
    >
      {/* Corner accents */}
      <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-ignite-primary/20 group-hover:border-ignite-accent/30 transition-colors" />
      <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-ignite-primary/20 group-hover:border-ignite-accent/30 transition-colors" />

      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 bg-ignite-900/50 border-b border-ignite-700">
        <div className="flex items-center gap-3 min-w-0">
          <span className="px-2 py-0.5 bg-ignite-primary/10 border border-ignite-primary/20 text-ignite-primary text-[8px] font-black uppercase tracking-widest flex-shrink-0">
            {match.team.name}
          </span>
          <span className="text-ignite-gray-600 text-[10px] font-medium truncate">
            {match.title}
          </span>
        </div>
        <div
          className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest flex-shrink-0 ml-3 ${
            isLive
              ? 'text-ignite-secondary'
              : isUpcoming
                ? 'text-ignite-accent'
                : 'text-ignite-gray-600'
          }`}
        >
          {isLive && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ignite-secondary" />
            </span>
          )}
          {statusLabel}
        </div>
      </div>

      {/* Body */}
      <div className="flex items-center p-5 gap-4">
        {/* Game badge */}
        <div className="w-10 h-10 flex-shrink-0 overflow-hidden border border-ignite-700">
          <Image
            src={match.game.photo_url}
            alt={match.game.name}
            width={40}
            height={40}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Teams + score */}
        <div className="flex-1 flex items-center justify-between gap-4 min-w-0">
          {/* Our team */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-8 h-8 flex-shrink-0 clip-corner overflow-hidden bg-ignite-700">
              <Image
                src={match.team.logo_url}
                alt={match.team.name}
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xs font-black text-white uppercase tracking-wider truncate">
              {match.team.name}
            </span>
          </div>

          {/* Score / VS */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {isUpcoming ? (
              <div className="flex items-center gap-1">
                <Swords size={14} className="text-ignite-600" />
                <span className="text-[10px] text-ignite-gray-600 font-black uppercase tracking-widest">
                  VS
                </span>
              </div>
            ) : hasScore ? (
              <div className="flex items-center gap-2">
                <span
                  className={`text-2xl font-black ${won ? 'text-ignite-accent' : 'text-white'}`}
                >
                  {match.score_us}
                </span>
                <span className="text-ignite-gray-600 text-xs font-black">:</span>
                <span
                  className={`text-2xl font-black ${!won ? 'text-ignite-accent' : 'text-white'}`}
                >
                  {match.score_opponent}
                </span>
              </div>
            ) : (
              <span className="text-[10px] text-ignite-gray-600 font-black uppercase tracking-widest">
                VS
              </span>
            )}
          </div>

          {/* Opponent */}
          <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
            <span className="text-xs font-black text-white uppercase tracking-wider truncate text-right">
              {match.opponent}
            </span>
            <div className="w-8 h-8 flex-shrink-0 clip-corner bg-ignite-700 flex items-center justify-center">
              <span className="text-white font-black text-[9px] uppercase">
                {match.opponent.substring(0, 2).toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-2.5 border-t border-ignite-700 bg-ignite-900/30">
        <div className="flex items-center gap-4 text-ignite-gray-600">
          <div className="flex items-center gap-1.5">
            <Calendar size={11} className="text-ignite-600" />
            <span className="text-[10px] font-medium">{formatMatchDate(match.match_date)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={11} className="text-ignite-600" />
            <span className="text-[10px] font-medium">{formatMatchTime(match.match_date)}</span>
          </div>
        </div>
        <span className="text-[9px] text-ignite-gray-600 font-medium uppercase tracking-widest">
          {match.game.name}
        </span>
      </div>
    </div>
  );
}

const STATUS_FILTERS = [
  { labelKey: 'matches.filterAll', value: 'all' },
  { labelKey: 'matches.filterLive', value: 'live' },
  { labelKey: 'matches.filterUpcoming', value: 'upcoming' },
  { labelKey: 'matches.filterPast', value: 'past' },
] as const;

export default function MatchListClient() {
  const { matchListData, isLoadingMatchList, setListPage, statusFilter, setStatusFilter } =
    useMatchesPublicContext();
  const { t } = useI18n();

  const containerRef = useReveal([matchListData]);

  const setPage = (page: number) => {
    setListPage(page);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 py-24">
        {/* Header */}
        <div className="mb-10 reveal">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-[2px] bg-ignite-secondary" />
            <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">
              {t('matches.battleSchedule')}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl italic font-black text-white uppercase tracking-tighter mb-3">
            {t('matches.allMatchesPrefix')}{' '}
            <span className="text-ignite-accent">{t('matches.allMatchesHighlight')}</span>
          </h1>
          <p className="text-ignite-gray-600 max-w-xl">{t('matches.allMatchesDesc')}</p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-8 reveal delay-100">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                setStatusFilter(f.value);
                setListPage(1);
              }}
              className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest clip-corner border transition-all ${
                statusFilter === f.value
                  ? 'bg-ignite-primary border-ignite-primary text-white'
                  : 'bg-ignite-800 border-ignite-700 text-ignite-gray-400 hover:border-ignite-primary/40 hover:text-white'
              }`}
            >
              {t(f.labelKey)}
              {f.value === 'live' && (
                <span className="ml-1.5 relative inline-flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-secondary opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-ignite-secondary" />
                </span>
              )}
            </button>
          ))}
        </div>

        {/* List */}
        {isLoadingMatchList ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-2 border-ignite-700 border-t-ignite-primary rounded-full animate-spin" />
          </div>
        ) : matchListData?.data?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-ignite-gray-600">
            <Swords size={32} className="mb-4 opacity-30" />
            <p className="text-sm font-medium">{t('matches.noMatchFound')}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {matchListData?.data?.map((match: TLandingMatchListItem, idx: number) => (
              <div key={match.id} className={`reveal ${idx < 3 ? `delay-${(idx + 1) * 100}` : ''}`}>
                <MatchListCard match={match} />
              </div>
            ))}
          </div>
        )}

        <PublicPagination meta={matchListData?.meta} onPageChange={setPage} />
      </div>
    </div>
  );
}
