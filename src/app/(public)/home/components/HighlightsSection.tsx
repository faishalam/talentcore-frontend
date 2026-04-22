'use client';
import { ArrowRight, Flame, Newspaper } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';
import useHomePublicContext from '../hooks';
import { TLandingHighlight, TLandingProgram } from '@/services/landing/types';

const categoryColor: Record<string, string> = {
  program: 'text-ignite-primary border-ignite-primary/30 bg-ignite-primary/10',
  news: 'text-ignite-accent border-ignite-accent/30 bg-ignite-accent/10',
};

const categoryLabel: Record<string, string> = {
  program: 'Program',
  news: 'News',
};

function getCategoryIcon(type: string) {
  if (type === 'news') return <Newspaper size={10} />;
  return <Flame size={10} />;
}

function getHref(item: TLandingHighlight) {
  if (item.type === 'news' && item.slug) return `/news/${item.slug}`;
  return '/foundation/programs';
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return '';
  return new Date(dateStr)
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    .toUpperCase();
}

export default function HighlightsSection() {
  const { landingHomeData } = useHomePublicContext();
  const containerRef = useReveal([landingHomeData?.posts, landingHomeData?.programs]);

  const programHighlights: TLandingHighlight[] = (landingHomeData?.programs ?? []).map(
    (p: TLandingProgram) => ({
      ...p,
      slug: null,
    }),
  );
  const highlights = [...programHighlights, ...(landingHomeData?.posts ?? [])];
  const featured = highlights[0];
  const rest = highlights.slice(1);

  return (
    <section
      ref={containerRef}
      className="relative py-24 overflow-hidden bg-ignite-800 -mx-[calc(50vw-50%)] w-screen"
    >
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-ignite-accent/4 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 reveal">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-ignite-accent"></div>
              <span className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.3em]">
                Highlights
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-[1]">
              PROGRAM &amp;
              <br />
              <span className="text-ignite-accent">EVENT TERBARU</span>
            </h2>
          </div>
          <Link
            href="/news"
            className="flex items-center text-ignite-primary text-xs font-bold uppercase tracking-widest hover:text-ignite-accent transition-colors self-start md:self-auto"
          >
            Lihat Semua <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>

        {/* Grid */}
        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:items-stretch lg:max-h-[480px]">
            {/* Featured card */}
            <div className="group relative overflow-hidden bg-ignite-900 border border-ignite-700 hover:border-ignite-accent/30 transition-all hover-lift flex flex-col reveal-left">
              <div className="h-64 overflow-hidden relative flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.thumbnail_url}
                  alt={featured.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ignite-800 via-ignite-800/30 to-transparent"></div>

                {/* Category badge */}
                <div
                  className={`absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 border text-[9px] font-black uppercase tracking-widest clip-corner ${categoryColor[featured.type]}`}
                >
                  {getCategoryIcon(featured.type)}
                  {categoryLabel[featured.type]}
                </div>
                <span className="absolute top-4 right-4 text-ignite-gray-600 text-[9px] font-mono">
                  {formatDate(featured.published_at ?? featured.created_at)}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-3 leading-tight">
                  {featured.title}
                </h3>
                <p className="text-ignite-gray-400 text-sm leading-relaxed mb-5">{featured.description}</p>
                <Link
                  href={getHref(featured)}
                  className="inline-flex items-center gap-2 text-ignite-primary text-xs font-black uppercase tracking-widest hover:text-ignite-accent transition-colors"
                >
                  Selengkapnya <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Side cards — max 3, tinggi sama rata */}
            <div className="flex flex-col gap-3 h-full reveal-right delay-100">
              {rest.map((item: TLandingHighlight) => (
                <div
                  key={item.id}
                  className="group flex gap-4 bg-ignite-900 border border-ignite-700 hover:border-ignite-primary/30 transition-all p-4 hover-lift flex-1"
                >
                  {/* Thumbnail */}
                  <div className="flex-shrink-0 w-20 h-20 overflow-hidden relative clip-corner">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.thumbnail_url}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ignite-800/60 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`flex items-center gap-1 px-2 py-0.5 border text-[8px] font-black uppercase tracking-widest clip-corner ${categoryColor[item.type]}`}
                        >
                          {getCategoryIcon(item.type)}
                          {categoryLabel[item.type]}
                        </span>
                        <span className="text-ignite-gray-700 text-[9px] font-mono">
                          {formatDate(item.published_at ?? item.created_at)}
                        </span>
                      </div>
                      <h3 className="text-sm font-black text-white uppercase tracking-tight leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-ignite-gray-600 text-[10px] leading-relaxed mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <Link
                      href={getHref(item)}
                      className="inline-flex items-center gap-1.5 text-ignite-primary text-[9px] font-black uppercase tracking-widest hover:text-ignite-accent transition-colors mt-2"
                    >
                      Baca <ArrowRight size={10} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
