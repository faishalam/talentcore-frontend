'use client';
import { ArrowRight, ArrowUpRight, Flame, Newspaper, Radio } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';
import useHomePublicContext from '../hooks';
import { TLandingHighlight, TLandingProgram } from '@/services/landing/types';
import { useI18n } from '@/i18n/I18nProvider';

const categoryColor: Record<string, string> = {
  program: 'text-ignite-primary border-ignite-primary/40 bg-ignite-primary/10',
  news: 'text-ignite-accent border-ignite-accent/40 bg-ignite-accent/10',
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
    .toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    .toUpperCase();
}

export default function HighlightsSection() {
  const { landingHomeData } = useHomePublicContext();
  const { t } = useI18n();
  const containerRef = useReveal([landingHomeData?.posts, landingHomeData?.programs]);

  const categoryLabel: Record<string, string> = {
    program: t('home.categoryProgram'),
    news: t('home.categoryNews'),
  };

  const programHighlights: TLandingHighlight[] = (landingHomeData?.programs ?? []).map(
    (p: TLandingProgram) => ({
      ...p,
      slug: null,
    }),
  );
  const highlights = [...programHighlights, ...(landingHomeData?.posts ?? [])];
  const featured = highlights[0];
  const rest = highlights.slice(1, 4);

  return (
    <section
      ref={containerRef}
      className="relative py-24 overflow-hidden bg-ignite-800 -mx-[calc(50vw-50%)] w-screen"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-ignite-accent/5 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-ignite-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Top accent strip */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ignite-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 reveal">
          <div>
            <div className="inline-flex items-center gap-3 mb-5 px-3 py-1.5 border border-ignite-accent/30 bg-ignite-accent/5 clip-corner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ignite-accent"></span>
              </span>
              <Radio size={11} className="text-ignite-accent" />
              <span className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.3em]">
                {t('home.highlightsLabel')}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl italic font-black text-white uppercase tracking-tight leading-[0.95]">
              {t('home.highlightsTitle1')}
              <br />
              <span className="bg-gradient-to-r from-ignite-accent via-ignite-secondary to-ignite-primary bg-clip-text text-transparent">
                {t('home.highlightsTitle2')}
              </span>
            </h2>
          </div>
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 self-start md:self-auto bg-ignite-800 border border-ignite-700 hover:border-ignite-primary px-5 py-3 text-xs font-black uppercase tracking-[0.2em] text-white hover:text-ignite-primary transition-all clip-corner"
          >
            {t('home.viewAll')}
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Grid */}
        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Featured card — cinematic full-image */}
            <Link
              href={getHref(featured)}
              className="group relative lg:col-span-7 overflow-hidden bg-ignite-800 border border-ignite-700 hover:border-ignite-accent/40 transition-all reveal-left clip-corner-lg min-h-[160px] flex"
            >
              {/* Background image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.thumbnail_url}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
              />

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-ignite-900/70 to-ignite-900/20"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-ignite-900/60 via-transparent to-transparent"></div>

              {/* Diagonal accent stripe (top-right) */}
              <div className="absolute -top-px right-0 w-32 h-1 bg-gradient-to-r from-transparent to-ignite-accent" />
              <div className="absolute top-0 right-0 w-1 h-24 bg-gradient-to-b from-ignite-accent to-transparent" />

              {/* Featured tag — top left */}
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <div className="bg-ignite-accent text-ignite-900 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.25em] clip-corner">
                  ★ Featured
                </div>
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 border text-[9px] font-black uppercase tracking-widest clip-corner ${categoryColor[featured.type]}`}
                >
                  {getCategoryIcon(featured.type)}
                  {categoryLabel[featured.type]}
                </div>
              </div>

              {/* Date — top right */}
              <span className="absolute top-6 right-6 text-ignite-gray-200 text-[10px] font-mono tracking-wider">
                {formatDate(featured.published_at ?? featured.created_at)}
              </span>

              {/* Content — bottom */}
              <div className="relative mt-auto p-7 md:p-8 w-full">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-black italic text-white uppercase tracking-tight mb-3 leading-[1.05] group-hover:text-ignite-accent transition-colors">
                  {featured.title}
                </h3>
                <p className="text-ignite-gray-100 text-sm md:text-base leading-relaxed mb-5 max-w-2xl line-clamp-2">
                  {featured.description}
                </p>
                <span className="inline-flex items-center gap-2 text-ignite-primary text-xs font-black uppercase tracking-[0.2em] group-hover:text-ignite-accent transition-colors">
                  {t('home.moreDetails')}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>

            {/* Side cards — numbered list */}
            <div className="lg:col-span-5 flex flex-col gap-4 reveal-right delay-100">
              {rest.map((item: TLandingHighlight, idx: number) => (
                <Link
                  key={item.id}
                  href={getHref(item)}
                  className="group relative flex gap-4 bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/40 transition-all p-4 flex-1 overflow-hidden clip-corner-lg"
                >
                  {/* Hover side accent */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-ignite-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />

                  {/* Number badge */}
                  <div className="absolute top-2 right-3 text-[40px] font-black italic text-ignite-700 group-hover:text-ignite-primary/30 transition-colors leading-none select-none pointer-events-none">
                    0{idx + 2}
                  </div>

                  {/* Thumbnail */}
                  <div className="flex-shrink-0 w-28 h-28 overflow-hidden relative clip-corner">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.thumbnail_url}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-ignite-900/70 via-transparent to-transparent"></div>
                    {/* Category icon overlay */}
                    <div
                      className={`absolute bottom-1 left-1 flex items-center justify-center h-6 w-6 border text-[10px] ${categoryColor[item.type]}`}
                    >
                      {getCategoryIcon(item.type)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between flex-1 min-w-0 relative z-10">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`text-[9px] font-black uppercase tracking-widest ${
                            item.type === 'news' ? 'text-ignite-accent' : 'text-ignite-primary'
                          }`}
                        >
                          {categoryLabel[item.type]}
                        </span>
                        <span className="h-px flex-1 bg-ignite-700" />
                        <span className="text-ignite-gray-400 text-[9px] font-mono">
                          {formatDate(item.published_at ?? item.created_at)}
                        </span>
                      </div>
                      <h3 className="text-sm md:text-[15px] font-black text-white uppercase tracking-tight leading-snug line-clamp-2 group-hover:text-ignite-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-ignite-gray-300 text-xs leading-relaxed mt-1.5 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-ignite-primary text-[10px] font-black uppercase tracking-widest mt-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all">
                      {t('home.read')}
                      <ArrowRight size={11} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
