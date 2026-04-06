'use client';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';

export default function ActivePlayerSection() {
  const containerRef = useReveal();
  return (
    <>
      <section
        ref={containerRef}
        className="relative bg-[#1C1C1C] py-24 overflow-hidden w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center space-x-3 mb-4 reveal-scale">
            <div className="w-8 h-[2px] bg-[#F5E600]"></div>
            <span className="text-[#F5E600] text-[10px] font-black uppercase tracking-[0.3em]">
              Active Player Profiles
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <h2 className="text-4xl font-black text-white uppercase tracking-tight reveal">
              TOP PERFORMERS
            </h2>
            <Link
              href="/roster"
              className="flex items-center text-[#FF6B00] text-xs font-bold uppercase tracking-widest hover:text-[#F5E600] transition-colors"
            >
              View Full Roster <ArrowRight size={14} className="ml-2" />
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
                className={`group relative overflow-hidden bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#FF6B00]/40 transition-all hover-lift reveal ${['delay-100', 'delay-200', 'delay-300'][idx]}`}
              >
                <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={player.img}
                    alt={player.name}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent"></div>
                  <div className="absolute top-3 left-3 px-2 py-1 bg-[#0A0A0A]/80 border border-[#FF6B00]/30 text-[#FF6B00] text-[8px] font-black uppercase tracking-widest">
                    {player.role}
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3 text-glow">
                    {player.name}
                  </h3>
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[8px] text-[#666] font-black uppercase tracking-widest block">
                        K/D Ratio
                      </span>
                      <span className="text-lg font-black text-[#F5E600]">{player.kd}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-[#666] font-black uppercase tracking-widest block">
                        Win Rate
                      </span>
                      <span className="text-lg font-black text-[#F5E600]">{player.wr}</span>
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
