'use client';

import { Calendar, ChevronRight, Clock, Swords, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';
import useMatchesPublicContext from '../hooks';
import { TLandingMatch } from '@/services/landing/types';
import { useI18n } from '@/i18n/I18nProvider';

function formatMatchDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatMatchTime(dateStr: string) {
  const date = new Date(dateStr);
  return (
    date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' WIB'
  );
}

function MatchCard({ match }: { match: TLandingMatch }) {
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
      <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-ignite-primary/20 group-hover:border-ignite-accent/30 transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-ignite-primary/20 group-hover:border-ignite-accent/30 transition-colors"></div>

      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-ignite-900/50 border-b border-ignite-700">
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 bg-ignite-primary/10 border border-ignite-primary/20 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
            {match.team.name}
          </span>
          <span className="text-ignite-gray-600 text-[10px] font-medium truncate max-w-[140px] sm:max-w-none">
            {match.title}
          </span>
        </div>
        <div
          className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest flex-shrink-0 ${
            isLive
              ? 'text-ignite-secondary'
              : isUpcoming
                ? 'text-ignite-accent'
                : 'text-ignite-gray-600'
          }`}
        >
          {isLive && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ignite-secondary"></span>
            </span>
          )}
          {statusLabel}
        </div>
      </div>

      {/* Score section */}
      <div className="flex items-center justify-between p-6 md:p-8">
        {/* Our team */}
        <div className="flex flex-col items-center space-y-3 flex-1">
          <div className="w-14 h-14 md:w-16 md:h-16 clip-corner overflow-hidden bg-ignite-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={match.team.logo_url}
              alt={match.team.name}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-xs font-black text-white uppercase tracking-wider text-center">
            {match.team.name}
          </span>
        </div>

        {/* Score / VS */}
        <div className="flex flex-col items-center space-y-2 px-4 md:px-6">
          {isUpcoming ? (
            <div className="text-center">
              <Swords size={24} className="text-ignite-600 mx-auto mb-2" />
              <div className="text-white text-lg font-black tracking-tight">
                {formatMatchTime(match.match_date)}
              </div>
              <div className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest mt-1">
                {t('matches.kickoff')}
              </div>
            </div>
          ) : hasScore ? (
            <div className="flex items-center gap-3 md:gap-4">
              <span
                className={`text-4xl md:text-5xl font-black ${won ? 'text-ignite-accent text-glow' : 'text-white'}`}
              >
                {match.score_us}
              </span>
              <div className="flex flex-col items-center">
                <div className="w-6 h-[2px] bg-ignite-700 mb-1"></div>
                <span className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest">
                  {t('matches.vs')}
                </span>
                <div className="w-6 h-[2px] bg-ignite-700 mt-1"></div>
              </div>
              <span
                className={`text-4xl md:text-5xl font-black ${!won ? 'text-ignite-accent text-glow' : 'text-white'}`}
              >
                {match.score_opponent}
              </span>
            </div>
          ) : (
            <div className="text-center">
              <Swords size={24} className="text-ignite-600 mx-auto mb-2" />
              <div className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest">
                {t('matches.vs')}
              </div>
            </div>
          )}
          {isPast && hasScore && (
            <span
              className={`text-[8px] font-black uppercase tracking-widest mt-2 px-2 py-0.5 clip-corner ${
                won
                  ? 'bg-ignite-accent/10 text-ignite-accent border border-ignite-accent/20'
                  : 'bg-ignite-gray-600/10 text-ignite-gray-600 border border-ignite-gray-600/20'
              }`}
            >
              {won ? t('matches.victory') : t('matches.defeat')}
            </span>
          )}
        </div>

        {/* Opponent */}
        <div className="flex flex-col items-center space-y-3 flex-1">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-ignite-700 clip-corner flex items-center justify-center">
            <span className="text-white font-black text-xs uppercase tracking-widest text-center px-1">
              {match.opponent.substring(0, 2).toUpperCase()}
            </span>
          </div>
          <span className="text-xs font-black text-white uppercase tracking-wider text-center">
            {match.opponent}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-ignite-700 bg-ignite-900/30">
        <div className="flex items-center gap-4 text-ignite-gray-600">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-ignite-600" />
            <span className="text-[10px] font-medium">{formatMatchDate(match.match_date)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-ignite-600" />
            <span className="text-[10px] font-medium">{formatMatchTime(match.match_date)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MatchesClient() {
  const { liveMatches, upcomingMatches, pastMatches } = useMatchesPublicContext();
  const { t } = useI18n();
  const containerRef = useReveal([liveMatches, upcomingMatches, pastMatches]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 py-24 pb-10">
        {/* Header */}
        <div className="">
          <div className="flex items-center space-x-3 mb-4 reveal-scale">
            <div className="w-8 h-[2px] bg-ignite-secondary"></div>
            <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">
              {t('matches.battleSchedule')}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl italic font-black text-white uppercase tracking-tighter mb-3 reveal">
            {t('matches.matchCenterPrefix')}{' '}
            <span className="text-ignite-accent">{t('matches.matchCenterHighlight')}</span>
          </h1>
          <p className="text-ignite-gray-600 max-w-xl reveal delay-100">
            {t('matches.matchCenterDesc')}
          </p>
          <div className="mt-6 reveal delay-200 w-full justify-end items-center flex">
            <Link
              href="/matches/list"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/40 text-white clip-corner font-bold text-xs uppercase tracking-widest transition-all"
            >
              <Swords size={13} className="text-ignite-primary" />
              {t('matches.viewAllMatches')}
              <ChevronRight size={13} className="text-ignite-primary" />
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10 pb-24">
        {/* Live matches */}
        {liveMatches.length > 0 && (
          <div className="">
            <div className="flex items-center gap-3 mb-6 reveal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ignite-secondary"></span>
              </span>
              <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">
                {t('matches.liveNow')}
              </h2>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-ignite-secondary/30 to-transparent"></div>
            </div>
            <div
              className={`grid grid-cols-1 ${liveMatches.length > 1 ? 'lg:grid-cols-2' : ''} gap-6`}
            >
              {liveMatches.map((match, idx) => (
                <div key={match.id} className={`reveal ${idx === 0 ? '' : 'delay-100'}`}>
                  <MatchCard match={match} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming matches */}
        {upcomingMatches.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6 reveal">
              <Trophy className="text-ignite-accent" size={16} />
              <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">
                {t('matches.upcomingMatch')}
              </h2>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-ignite-accent/20 to-transparent"></div>
            </div>
            <div
              className={`grid grid-cols-1 ${upcomingMatches.length > 1 ? 'lg:grid-cols-2' : ''} gap-6`}
            >
              {upcomingMatches.map((match, idx) => (
                <div key={match.id} className={`reveal ${idx === 0 ? 'delay-100' : 'delay-200'}`}>
                  <MatchCard match={match} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Past matches */}
        {pastMatches.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6 reveal">
              <Trophy className="text-ignite-accent" size={16} />
              <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">
                {t('matches.pastMatch')}
              </h2>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-ignite-accent/20 to-transparent"></div>
            </div>
            <div
              className={`grid grid-cols-1 ${pastMatches.length > 1 ? 'lg:grid-cols-2' : ''} gap-6`}
            >
              {pastMatches.map((match, idx) => (
                <div key={match.id} className={`reveal ${idx === 0 ? 'delay-100' : 'delay-200'}`}>
                  <MatchCard match={match} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
