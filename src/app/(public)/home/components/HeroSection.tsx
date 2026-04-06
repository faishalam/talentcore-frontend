'use client';
import { ChevronRight, Crosshair, Flame, Trophy, Users } from 'lucide-react';
import Link from 'next/link';
import StatCard from './heroSection/StatCard';
import { useReveal } from '@/utils/useReveal';

export default function HeroSection() {
  const containerRef = useReveal();
  return (
    <>
      <section
        ref={containerRef}
        className="relative min-h-svh flex items-start lg:items-center overflow-hidden bg-[#0A0A0A] w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF6B00]/5 via-transparent to-[#0A0A0A]"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF6B00]/5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F5E600]/5 blur-[120px] rounded-full"></div>

        <div className="absolute top-32 left-8 w-[1px] h-32 bg-gradient-to-b from-[#F5E600]/30 to-transparent hidden lg:block"></div>
        <div className="absolute top-32 left-8 w-16 h-[1px] bg-gradient-to-r from-[#F5E600]/30 to-transparent hidden lg:block"></div>
        <div className="absolute bottom-12 right-8 w-[1px] h-32 bg-gradient-to-t from-[#FF6B00]/30 to-transparent hidden lg:block"></div>
        <div className="absolute bottom-12 right-8 w-16 h-[1px] bg-gradient-to-l from-[#FF6B00]/30 to-transparent hidden lg:block"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-10 md:gap-16 lg:gap-24 items-center w-full py-12 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <div className="space-y-4 w-full">
              <div className="inline-flex items-center space-x-3 px-4 py-2 bg-[#1C1C1C] border border-[#F5E600]/20 clip-corner reveal-scale">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9900] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9900]"></span>
                </span>
                <span className="text-[#FF9900] text-[10px] font-black uppercase tracking-[0.2em]">
                  Season 2026 Active
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase reveal">
                IGNITE
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5E600] via-[#FF6B00] to-[#FF9900] text-glow">
                  YOUR
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9900] to-[#FF6B00]">
                  LEGACY
                </span>
              </h1>

              <p className="text-[#888] max-w-lg md:max-w-none lg:max-w-lg leading-relaxed text-lg reveal delay-100">
                Professional-grade training, structured coaching, and sustainable career paths for
                the next generation of competitive gaming champions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 reveal delay-200">
                <Link
                  href="/career"
                  className="group px-8 py-4 bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-[#0A0A0A] clip-corner-lg font-black text-sm uppercase tracking-wider transition-all hover:shadow-lg hover:shadow-[#FF6B00]/20 flex items-center justify-center space-x-3"
                >
                  <Crosshair size={18} />
                  <span>Join As Talent</span>
                  <ChevronRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/foundation"
                  className="px-8 py-4 bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#F5E600]/30 text-white clip-corner-lg font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center space-x-2"
                >
                  <Flame size={16} className="text-[#FF6B00]" />
                  <span>Our Mission</span>
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block reveal-right delay-200">
              <div className="relative clip-corner-lg overflow-hidden border border-[#2A2A2A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://picsum.photos/seed/esport/800/600"
                  alt="Talent Training"
                  className="w-full h-[500px] object-cover opacity-60 hover:opacity-80 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent"></div>

                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#FF9900] rounded-full animate-pulse"></div>
                  <span className="text-[#FF9900] text-[9px] font-black uppercase tracking-widest">
                    Live Feed
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-[#666] text-[9px] font-mono">
                  SYS://TALENTCORE_v3.2
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Trophy className="text-[#F5E600]" size={18} />
                    <span className="text-[#F5E600] font-black uppercase tracking-widest text-[10px]">
                      Featured Moment
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">
                    Delta Force: National Invitational Winner 2024
                  </h3>
                </div>
              </div>

              <div className="absolute -bottom-8 -left-8 bg-[#1C1C1C] border border-[#F5E600]/20 p-5 clip-corner z-20 glow-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B00] to-[#F5E600] clip-corner flex items-center justify-center">
                    <Users className="text-[#0A0A0A]" size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] text-[#888] uppercase font-black tracking-[0.2em]">
                      Active Members
                    </p>
                    <p className="text-2xl font-black text-white tracking-tight">1,200+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-8 w-full">
            <div className="reveal delay-100">
              <StatCard value="250+" label="Talents Binaan" />
            </div>
            <div className="reveal delay-200">
              <StatCard value="15+" label="Active Pro" />
            </div>
            <div className="reveal delay-300">
              <StatCard value="5" label="Game Divisions" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
