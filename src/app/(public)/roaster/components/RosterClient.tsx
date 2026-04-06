'use client';

import { useState } from 'react';
import { Crosshair, Eye, Shield, Star, Trophy, X } from 'lucide-react';
import { useReveal } from '@/utils/useReveal';

type TPlayer = {
  id: string;
  name: string;
  ign: string;
  division: string;
  role: string;
  image: string;
  stats: { kda: string; winrate: string; matches: number };
  achievements: string[];
};

const MOCK_PLAYERS: TPlayer[] = [
  {
    id: '1',
    name: 'Andi Wijaya',
    ign: 'Skywalker',
    division: 'Valorant',
    role: 'Duelist',
    image: 'https://picsum.photos/seed/p1/400/500',
    stats: { kda: '1.45', winrate: '68%', matches: 142 },
    achievements: ['MVP Valorant Masters 2023', 'Top 5 APAC Challenger'],
  },
  {
    id: '2',
    name: 'Sarah Kim',
    ign: 'Luna',
    division: 'Valorant',
    role: 'Controller',
    image: 'https://picsum.photos/seed/p2/400/500',
    stats: { kda: '1.20', winrate: '62%', matches: 98 },
    achievements: ['Rising Star Award 2024'],
  },
  {
    id: '3',
    name: 'Budi Santoso',
    ign: 'IronFist',
    division: 'Mobile Legends',
    role: 'Jungler',
    image: 'https://picsum.photos/seed/p3/400/500',
    stats: { kda: '4.80', winrate: '74%', matches: 310 },
    achievements: ['MPL S12 Grand Finalist'],
  },
  {
    id: '4',
    name: 'Rina Putri',
    ign: 'Valkyrie',
    division: 'PUBG Mobile',
    role: 'Sniper',
    image: 'https://picsum.photos/seed/p4/400/500',
    stats: { kda: '2.40', winrate: '45%', matches: 204 },
    achievements: ['PMPL Indonesia Top Fragger'],
  },
];

const DIVISIONS = ['All', 'Valorant', 'Mobile Legends', 'PUBG Mobile'];

function PlayerCard({ player, onClick }: { player: TPlayer; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group relative bg-[#1C1C1C] border border-[#2A2A2A] overflow-hidden cursor-pointer hover:border-[#FF6B00]/40 transition-all hover-lift"
    >
      {/* Corner decorations */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#FF6B00]/20 z-10 group-hover:border-[#F5E600]/40 transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#FF6B00]/20 z-10 group-hover:border-[#F5E600]/40 transition-colors"></div>

      <div className="aspect-[4/5] overflow-hidden relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={player.image}
          alt={player.ign}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent"></div>

        <div className="absolute top-3 left-3 z-10">
          <div className="px-2 py-1 bg-[#0A0A0A]/80 border border-[#FF6B00]/30 text-[#FF6B00] text-[8px] font-black uppercase tracking-widest">
            {player.role}
          </div>
        </div>
        <div className="absolute top-3 right-3 z-10">
          <div className="px-2 py-1 bg-[#0A0A0A]/80 border border-[#F5E600]/20 text-[#F5E600] text-[8px] font-black uppercase tracking-widest">
            {player.division}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight leading-none mb-1 text-glow">
              {player.ign}
            </h3>
            <p className="text-[#666] text-xs font-medium">{player.name}</p>
          </div>
          <div className="flex gap-3">
            <div className="text-right">
              <span className="text-[7px] text-[#666] font-black uppercase tracking-widest block">
                KDA
              </span>
              <span className="text-sm font-black text-[#F5E600]">{player.stats.kda}</span>
            </div>
            <div className="text-right">
              <span className="text-[7px] text-[#666] font-black uppercase tracking-widest block">
                WR
              </span>
              <span className="text-sm font-black text-[#F5E600]">{player.stats.winrate}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#2A2A2A] flex items-center justify-between">
          <span className="text-[8px] text-[#666] font-black uppercase tracking-widest">
            {player.stats.matches} matches played
          </span>
          <div className="flex items-center text-[#FF6B00] text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye size={10} className="mr-1" />
            Profile
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayerModal({ player, onClose }: { player: TPlayer; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0A0A0A]/90 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#1C1C1C] border border-[#2A2A2A] w-full max-w-4xl overflow-hidden flex flex-col md:flex-row">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#F5E600]/30 z-20"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#FF6B00]/30 z-20"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#0A0A0A] border border-[#2A2A2A] text-[#888] hover:text-[#F5E600] hover:border-[#F5E600]/30 z-20 clip-corner transition-all"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="w-full md:w-2/5 h-[300px] md:h-auto relative flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={player.image} alt={player.ign} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C1C1C]/50 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] to-transparent md:hidden"></div>
        </div>

        {/* Details */}
        <div className="p-8 md:p-10 w-full md:w-3/5 overflow-y-auto max-h-[65vh] md:max-h-none">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-[9px] font-black uppercase tracking-widest">
                {player.division}
              </span>
              <span className="px-2 py-1 bg-[#F5E600]/10 border border-[#F5E600]/20 text-[#F5E600] text-[9px] font-black uppercase tracking-widest">
                {player.role}
              </span>
            </div>
            <h2 className="text-4xl font-black text-white uppercase mb-1 tracking-tight text-glow">
              {player.ign}
            </h2>
            <p className="text-[#888] text-base font-medium">{player.name}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-10">
            {[
              { label: 'KDA Ratio', value: player.stats.kda, icon: <Crosshair size={14} /> },
              { label: 'Win Rate', value: player.stats.winrate, icon: <Shield size={14} /> },
              {
                label: 'Total Games',
                value: player.stats.matches.toString(),
                icon: <Trophy size={14} />,
              },
            ].map((stat, idx) => (
              <div key={idx} className="bg-[#0A0A0A] border border-[#2A2A2A] p-4 clip-corner">
                <div className="flex items-center gap-1.5 mb-2 text-[#FF6B00]">
                  {stat.icon}
                  <span className="text-[8px] uppercase font-black tracking-widest">
                    {stat.label}
                  </span>
                </div>
                <p className="text-2xl font-black text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
              <Trophy size={14} className="text-[#F5E600]" />
              Major Achievements
            </h4>
            <ul className="space-y-3">
              {player.achievements.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-[#ccc] text-sm">
                  <Star size={12} className="mt-1 text-[#FF6B00] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RosterClient() {
  const containerRef = useReveal();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPlayer, setSelectedPlayer] = useState<TPlayer | null>(null);

  const filteredPlayers =
    activeFilter === 'All' ? MOCK_PLAYERS : MOCK_PLAYERS.filter((p) => p.division === activeFilter);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 py-24">
        {/* Header */}
        <div className="mb-16 reveal">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-[2px] bg-[#F5E600]"></div>
            <span className="text-[#F5E600] text-[10px] font-black uppercase tracking-[0.3em]">
              Team Roster
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-3">
                DIGITAL <span className="text-[#FF6B00]">ROSTER</span>
              </h1>
              <p className="text-[#666] max-w-xl">
                Meet the elite athletes of TalentCore Foundation. Filter through our divisions to
                find your favorite players.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {DIVISIONS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all clip-corner ${
                    activeFilter === f
                      ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-[#0A0A0A] glow-pulse'
                      : 'bg-[#1C1C1C] text-[#666] hover:text-white border border-[#2A2A2A] hover:border-[#FF6B00]/30'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPlayers.map((player, idx) => (
            <div
              key={player.id}
              className={`reveal ${['delay-100', 'delay-200', 'delay-300', 'delay-400'][idx % 4]}`}
            >
              <PlayerCard player={player} onClick={() => setSelectedPlayer(player)} />
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedPlayer && (
          <PlayerModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
        )}
      </div>
    </div>
  );
}
