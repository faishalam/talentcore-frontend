'use client';

import { Calendar, ChevronRight, Clock, Swords, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';

type TMatchResult = { ourScore: number; theirScore: number; won: boolean };
type TMatch = {
  id: string;
  game: string;
  opponent: string;
  opponentLogo: string;
  tournament: string;
  date: string;
  time: string;
  status: 'Live' | 'Upcoming' | 'Finished';
  result?: TMatchResult;
};

const MOCK_MATCHES: TMatch[] = [
  {
    id: '1',
    game: 'Valorant',
    opponent: 'Team Secret',
    opponentLogo: 'https://picsum.photos/seed/ts/100/100',
    tournament: 'APAC Challengers 2024',
    date: 'Today',
    time: '19:00 WIB',
    status: 'Live',
    result: { ourScore: 12, theirScore: 9, won: false },
  },
  {
    id: '2',
    game: 'Mobile Legends',
    opponent: 'EVOS Glory',
    opponentLogo: 'https://picsum.photos/seed/evos/100/100',
    tournament: 'MPL Indonesia S14',
    date: 'Aug 24, 2024',
    time: '15:30 WIB',
    status: 'Upcoming',
  },
  {
    id: '3',
    game: 'Valorant',
    opponent: 'Rex Regum Qeon',
    opponentLogo: 'https://picsum.photos/seed/rrq/100/100',
    tournament: 'VCT ID Open Qualifier',
    date: 'Aug 20, 2024',
    time: '10:00 WIB',
    status: 'Finished',
    result: { ourScore: 2, theirScore: 0, won: true },
  },
];

function MatchCard({ match }: { match: TMatch }) {
  return (
    <div
      className={`relative bg-[#1C1C1C] border overflow-hidden transition-all group hover-lift ${
        match.status === 'Live'
          ? 'border-[#FF9900]/40 glow-pulse'
          : 'border-[#2A2A2A] hover:border-[#FF6B00]/30'
      }`}
    >
      {/* Corner accents */}
      <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-[#FF6B00]/20 group-hover:border-[#F5E600]/30 transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-[#FF6B00]/20 group-hover:border-[#F5E600]/30 transition-colors"></div>

      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#0A0A0A]/50 border-b border-[#2A2A2A]">
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-[8px] font-black uppercase tracking-widest">
            {match.game}
          </span>
          <span className="text-[#666] text-[10px] font-medium truncate max-w-[140px] sm:max-w-none">
            {match.tournament}
          </span>
        </div>
        <div
          className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest flex-shrink-0 ${
            match.status === 'Live'
              ? 'text-[#FF9900]'
              : match.status === 'Upcoming'
                ? 'text-[#F5E600]'
                : 'text-[#666]'
          }`}
        >
          {match.status === 'Live' && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9900] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9900]"></span>
            </span>
          )}
          {match.status}
        </div>
      </div>

      {/* Score section */}
      <div className="flex items-center justify-between p-6 md:p-8">
        {/* Our team */}
        <div className="flex flex-col items-center space-y-3 flex-1">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#FF6B00] to-[#F5E600] clip-corner flex items-center justify-center text-[#0A0A0A] font-black text-xl shadow-lg">
            TC
          </div>
          <span className="text-xs font-black text-white uppercase tracking-wider">TalentCore</span>
        </div>

        {/* Score / VS */}
        <div className="flex flex-col items-center space-y-2 px-4 md:px-6">
          {match.status === 'Upcoming' ? (
            <div className="text-center">
              <Swords size={24} className="text-[#3A3A3A] mx-auto mb-2" />
              <div className="text-white text-lg font-black tracking-tight">{match.time}</div>
              <div className="text-[8px] text-[#666] font-black uppercase tracking-widest mt-1">
                KICKOFF
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 md:gap-4">
              <span
                className={`text-4xl md:text-5xl font-black ${match.result?.won ? 'text-[#F5E600] text-glow' : 'text-white'}`}
              >
                {match.result?.ourScore}
              </span>
              <div className="flex flex-col items-center">
                <div className="w-6 h-[2px] bg-[#2A2A2A] mb-1"></div>
                <span className="text-[8px] text-[#666] font-black uppercase tracking-widest">
                  VS
                </span>
                <div className="w-6 h-[2px] bg-[#2A2A2A] mt-1"></div>
              </div>
              <span
                className={`text-4xl md:text-5xl font-black ${!match.result?.won && match.status === 'Finished' ? 'text-[#F5E600] text-glow' : 'text-white'}`}
              >
                {match.result?.theirScore}
              </span>
            </div>
          )}
          {match.status === 'Finished' && (
            <span
              className={`text-[8px] font-black uppercase tracking-widest mt-2 px-2 py-0.5 clip-corner ${
                match.result?.won
                  ? 'bg-[#F5E600]/10 text-[#F5E600] border border-[#F5E600]/20'
                  : 'bg-[#666]/10 text-[#666] border border-[#666]/20'
              }`}
            >
              {match.result?.won ? 'Victory' : 'Defeat'}
            </span>
          )}
        </div>

        {/* Opponent */}
        <div className="flex flex-col items-center space-y-3 flex-1">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-[#2A2A2A] clip-corner p-2 flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={match.opponentLogo}
              alt={match.opponent}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-xs font-black text-white uppercase tracking-wider text-center">
            {match.opponent}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-[#2A2A2A] bg-[#0A0A0A]/30">
        <div className="flex items-center gap-4 text-[#666]">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-[#3A3A3A]" />
            <span className="text-[10px] font-medium">{match.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-[#3A3A3A]" />
            <span className="text-[10px] font-medium">{match.time}</span>
          </div>
        </div>
        <Link
          href={`/matches/${match.id}`}
          className="flex items-center text-[#FF6B00] text-[10px] font-black uppercase tracking-widest hover:text-[#F5E600] transition-colors"
        >
          Details <ChevronRight size={12} className="ml-1" />
        </Link>
      </div>
    </div>
  );
}

export default function MatchesClient() {
  const containerRef = useReveal();
  const liveMatch = MOCK_MATCHES.find((m) => m.status === 'Live');
  const others = MOCK_MATCHES.filter((m) => m.status !== 'Live');

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 py-24">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-4 reveal-scale">
            <div className="w-8 h-[2px] bg-[#FF9900]"></div>
            <span className="text-[#FF9900] text-[10px] font-black uppercase tracking-[0.3em]">
              Battle Schedule
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-3 reveal">
            MATCH <span className="text-[#FF6B00]">CENTER</span>
          </h1>
          <p className="text-[#666] max-w-xl reveal delay-100">
            Keep track of our professional teams as they compete in major tournaments around the
            world.
          </p>
        </div>

        {/* Live match */}
        {liveMatch && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6 reveal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9900] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9900]"></span>
              </span>
              <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">Live Now</h2>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-[#FF9900]/30 to-transparent"></div>
            </div>
            <div className="reveal delay-100">
              <MatchCard match={liveMatch} />
            </div>
          </div>
        )}

        {/* Upcoming & Past */}
        <div>
          <div className="flex items-center gap-3 mb-6 reveal">
            <Trophy className="text-[#F5E600]" size={16} />
            <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">
              Upcoming &amp; Past Results
            </h2>
            <div className="flex-grow h-[1px] bg-gradient-to-r from-[#F5E600]/20 to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {others.map((match, idx) => (
              <div key={match.id} className={`reveal ${idx === 0 ? 'delay-100' : 'delay-200'}`}>
                <MatchCard match={match} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
