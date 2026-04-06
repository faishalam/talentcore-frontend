'use client';

import { ArrowRight, BookOpen, Crosshair, Gamepad2, Users } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';

const GAME_CATALOG = [
  {
    title: 'Valorant',
    tag: 'FPS',
    description:
      'A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities.',
    roles: ['Duelist', 'Initiator', 'Controller', 'Sentinel'],
    curriculum: 'Focus on crosshair placement, utility usage, and site execution strategies.',
    image: 'https://picsum.photos/seed/valorant-art/600/400',
    players: 12,
    winrate: '68%',
  },
  {
    title: 'Mobile Legends',
    tag: 'MOBA',
    description:
      'The premier mobile MOBA experience requiring lightning-fast reflexes and macro intelligence.',
    roles: ['Jungler', 'Roamer', 'Gold Lane', 'Mid Lane', 'Exp Lane'],
    curriculum: 'Rotation patterns, draft analysis, and objective-based teamfighting.',
    image: 'https://picsum.photos/seed/mlbb-art/600/400',
    players: 18,
    winrate: '74%',
  },
  {
    title: 'PUBG Mobile',
    tag: 'BR',
    description:
      'Strategic battle royale survival where position and tactical movement are key to the dinner.',
    roles: ['IGL', 'Scout', 'Fragger', 'Support'],
    curriculum: 'Circle prediction, terrain exploitation, and vehicle-based rotations.',
    image: 'https://picsum.photos/seed/pubg-art/600/400',
    players: 8,
    winrate: '45%',
  },
];

export default function GamesClient() {
  const containerRef = useReveal();

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 py-24">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-4 reveal-scale">
            <div className="w-8 h-[2px] bg-[#FF6B00]"></div>
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.3em]">
              Game Divisions
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-3 reveal">
            GAME <span className="text-[#F5E600]">CATALOG</span>
          </h1>
          <p className="text-[#666] max-w-xl reveal delay-100">
            Explore our supported game divisions and the specialized training curriculum we provide
            for each.
          </p>
        </div>

        <div className="space-y-24">
          {GAME_CATALOG.map((game, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 items-stretch`}
            >
              {/* Image */}
              <div className={`w-full lg:w-1/2 ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
                <div className="relative group overflow-hidden border border-[#2A2A2A] hover:border-[#FF6B00]/30 transition-all h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-[300px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>

                  {/* HUD overlays */}
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-[#0A0A0A]/80 border border-[#FF6B00]/30 text-[#FF6B00] text-[8px] font-black uppercase tracking-widest">
                      {game.tag}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 text-[#666] text-[8px] font-mono">
                    DIV://0{idx + 1}
                  </div>

                  {/* Bottom stats */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                    <div className="bg-[#0A0A0A]/80 border border-[#2A2A2A] px-3 py-2 clip-corner">
                      <span className="text-[7px] text-[#666] font-black uppercase tracking-widest block">
                        Players
                      </span>
                      <span className="text-sm font-black text-white">{game.players}</span>
                    </div>
                    <div className="bg-[#0A0A0A]/80 border border-[#2A2A2A] px-3 py-2 clip-corner">
                      <span className="text-[7px] text-[#666] font-black uppercase tracking-widest block">
                        Avg WR
                      </span>
                      <span className="text-sm font-black text-[#F5E600]">{game.winrate}</span>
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
                    <Gamepad2 size={16} className="text-[#FF6B00]" />
                    <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.2em]">
                      Division 0{idx + 1}
                    </span>
                  </div>
                  <h2 className="text-4xl font-black text-white uppercase mb-4 tracking-tight">
                    {game.title}
                  </h2>
                  <p className="text-[#888] leading-relaxed">{game.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-[#F5E600] font-black uppercase tracking-widest text-[10px]">
                      <Users size={14} />
                      <span>Roles We Train</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {game.roles.map((role) => (
                        <span
                          key={role}
                          className="px-3 py-1.5 bg-[#1C1C1C] border border-[#2A2A2A] text-[10px] text-[#ccc] font-bold uppercase tracking-wider clip-corner hover:border-[#FF6B00]/30 transition-colors"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-[#FF9900] font-black uppercase tracking-widest text-[10px]">
                      <BookOpen size={14} />
                      <span>Curriculum Focus</span>
                    </div>
                    <p className="text-xs text-[#666] leading-relaxed">{game.curriculum}</p>
                  </div>
                </div>

                <Link
                  href={`/games/${idx + 1}`}
                  className="group inline-flex items-center gap-3 px-6 py-3 bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/40 text-white clip-corner font-bold text-xs uppercase tracking-widest transition-all w-fit"
                >
                  <Crosshair size={14} className="text-[#FF6B00]" />
                  <span>View Full Curriculum</span>
                  <ArrowRight
                    size={12}
                    className="text-[#FF6B00] group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
