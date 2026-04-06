'use client';
import { ArrowRight, CalendarDays, Flame, Trophy, Users } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';

type THighlight = {
  id: number;
  category: string;
  categoryIcon: React.ReactNode;
  date: string;
  title: string;
  desc: string;
  img: string;
  href: string;
  featured?: boolean;
};

const HIGHLIGHTS: THighlight[] = [
  {
    id: 1,
    category: 'Program',
    categoryIcon: <Flame size={10} />,
    date: 'MAR 2026',
    title: 'Basic Training Batch 12 — Resmi Dibuka',
    desc: 'Program Basic Training gelombang ke-12 resmi dibuka untuk semua divisi. Kuota terbatas 80 slot per divisi. Daftar sekarang sebelum ditutup.',
    img: 'https://picsum.photos/seed/hl1/900/600',
    href: '/career/talent',
    featured: true,
  },
  {
    id: 2,
    category: 'Event',
    categoryIcon: <Trophy size={10} />,
    date: 'FEB 2026',
    title: 'TalentCore Invitational 2026 — Recap',
    desc: 'Tim Delta Force raih gelar juara di turnamen internal pertama tahun ini dengan skor sempurna.',
    img: 'https://picsum.photos/seed/hl2/600/400',
    href: '/matches',
  },
  {
    id: 3,
    category: 'Program',
    categoryIcon: <Users size={10} />,
    date: 'JAN 2026',
    title: 'Pro Pipeline: 5 Alumni Berhasil Kontrak Profesional',
    desc: 'Lima talent dari program Pro Pipeline berhasil menandatangani kontrak dengan tim tier-1 Asia Tenggara.',
    img: 'https://picsum.photos/seed/hl3/600/400',
    href: '/career/talent',
  },
  {
    id: 4,
    category: 'Event',
    categoryIcon: <CalendarDays size={10} />,
    date: 'DEC 2025',
    title: 'Year-End Showcase — Best Plays 2025',
    desc: 'Kumpulan momen terbaik seluruh talent TalentCore sepanjang tahun 2025 dalam satu highlight reel.',
    img: 'https://picsum.photos/seed/hl4/600/400',
    href: '/news',
  },
];

const categoryColor: Record<string, string> = {
  Program: 'text-[#FF6B00] border-[#FF6B00]/30 bg-[#FF6B00]/10',
  Event: 'text-[#F5E600] border-[#F5E600]/30 bg-[#F5E600]/10',
};

export default function HighlightsSection() {
  const containerRef = useReveal();
  const [featured, ...rest] = HIGHLIGHTS;

  return (
    <section ref={containerRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#F5E600]/4 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 reveal">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-[#F5E600]"></div>
              <span className="text-[#F5E600] text-[10px] font-black uppercase tracking-[0.3em]">
                Highlights
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-[1]">
              PROGRAM &amp;
              <br />
              <span className="text-[#F5E600]">EVENT TERBARU</span>
            </h2>
          </div>
          <Link
            href="/news"
            className="flex items-center text-[#FF6B00] text-xs font-bold uppercase tracking-widest hover:text-[#F5E600] transition-colors self-start md:self-auto"
          >
            Lihat Semua <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:items-stretch lg:max-h-[480px]">
          {/* Featured card */}
          <div className="group relative overflow-hidden bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#F5E600]/30 transition-all hover-lift flex flex-col reveal-left">
            <div className="h-64 overflow-hidden relative flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.img}
                alt={featured.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/30 to-transparent"></div>

              {/* Category badge */}
              <div
                className={`absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 border text-[9px] font-black uppercase tracking-widest clip-corner ${categoryColor[featured.category]}`}
              >
                {featured.categoryIcon}
                {featured.category}
              </div>
              <span className="absolute top-4 right-4 text-[#666] text-[9px] font-mono">
                {featured.date}
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-3 leading-tight">
                {featured.title}
              </h3>
              <p className="text-[#888] text-sm leading-relaxed mb-5">{featured.desc}</p>
              <Link
                href={featured.href}
                className="inline-flex items-center gap-2 text-[#FF6B00] text-xs font-black uppercase tracking-widest hover:text-[#F5E600] transition-colors"
              >
                Selengkapnya <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Side cards — max 3, tinggi sama rata */}
          <div className="flex flex-col gap-3 h-full reveal-right delay-100">
            {rest.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="group flex gap-4 bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#FF6B00]/30 transition-all p-4 hover-lift flex-1"
              >
                {/* Thumbnail */}
                <div className="flex-shrink-0 w-20 h-20 overflow-hidden relative clip-corner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/60 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between flex-1 min-w-0">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`flex items-center gap-1 px-2 py-0.5 border text-[8px] font-black uppercase tracking-widest clip-corner ${categoryColor[item.category]}`}
                      >
                        {item.categoryIcon}
                        {item.category}
                      </span>
                      <span className="text-[#555] text-[9px] font-mono">{item.date}</span>
                    </div>
                    <h3 className="text-sm font-black text-white uppercase tracking-tight leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[#FF6B00] text-[9px] font-black uppercase tracking-widest hover:text-[#F5E600] transition-colors mt-2"
                  >
                    Baca <ArrowRight size={10} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
