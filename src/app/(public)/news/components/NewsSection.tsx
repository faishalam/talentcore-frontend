'use client';
import { useNewsPublicContext } from '../hooks';
import { TLandingNews } from '@/services/landing/types';
import { Calendar, ChevronRight, Flame, Loader2, Newspaper, X } from 'lucide-react';
import Link from 'next/link';
import PublicPagination from '@/components/molecules/public-pagination';
import formatDate from '@/utils/formatDate';
import CInput from '@/components/atoms/input';
import { useI18n } from '@/i18n/I18nProvider';

const categoryColor: Record<string, string> = {
  program: 'text-ignite-primary border-ignite-primary/30 bg-ignite-primary/10',
  news: 'text-ignite-accent border-ignite-accent/30 bg-ignite-accent/10',
};

function getCategoryIcon(type: string) {
  if (type === 'news') return <Newspaper size={10} />;
  return <Flame size={10} />;
}

function CategoryBadge({ type }: { type: string }) {
  const { t } = useI18n();
  const categoryLabel: Record<string, string> = {
    program: t('news.typeProgram'),
    news: t('news.typeNews'),
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 border text-[8px] font-black uppercase tracking-widest clip-corner ${categoryColor[type]}`}
    >
      {getCategoryIcon(type)}
      {categoryLabel[type]}
    </span>
  );
}

function FeaturedCard({ article }: { article: TLandingNews }) {
  const { t } = useI18n();
  return (
    <Link
      href={`/news/${article.id}`}
      className="group relative block overflow-hidden bg-ignite-900 border border-ignite-700 hover:border-ignite-accent/40 transition-all hover-lift"
    >
      <div className="relative aspect-[16/7] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.thumbnail_url}
          alt={article.title}
          className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-3 mb-3">
            <CategoryBadge type={article.type} />
            <span className="text-ignite-gray-400 text-[9px] font-mono flex items-center gap-1">
              <Calendar size={9} />
              {formatDate(article.published_at ?? article.created_at)}
            </span>
          </div>
          <h2 className="text-white font-black text-xl md:text-2xl leading-snug mb-2 group-hover:text-ignite-accent transition-colors line-clamp-2 uppercase tracking-tight">
            {article.title}
          </h2>
          <p className="text-ignite-gray-200 text-xs leading-relaxed line-clamp-2 mb-4 max-w-2xl">
            {article.description}
          </p>
          <span className="inline-flex items-center gap-1.5 text-ignite-primary text-[10px] font-black uppercase tracking-widest group-hover:gap-2.5 transition-all">
            {t('news.readFull')} <ChevronRight size={10} />
          </span>
        </div>
      </div>
    </Link>
  );
}

function SideCard({ article }: { article: TLandingNews }) {
  return (
    <Link
      href={`/news/${article.id}`}
      className="group flex gap-3 bg-ignite-900 border border-ignite-700 hover:border-ignite-primary/30 transition-all p-3 hover-lift"
    >
      <div className="flex-shrink-0 w-24 h-20 overflow-hidden relative clip-corner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.thumbnail_url}
          alt={article.title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
        />
      </div>
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <CategoryBadge type={article.type} />
          </div>
          <h3 className="text-white font-black text-xs leading-snug line-clamp-2 group-hover:text-ignite-accent transition-colors uppercase tracking-tight">
            {article.title}
          </h3>
        </div>
        <span className="text-ignite-gray-700 text-[9px] font-mono flex items-center gap-1 mt-1">
          <Calendar size={8} />
          {formatDate(article.published_at ?? article.created_at)}
        </span>
      </div>
    </Link>
  );
}

function SmallCard({ article }: { article: TLandingNews }) {
  return (
    <Link
      href={`/news/${article.id}`}
      className="group relative bg-ignite-900 border border-ignite-700 hover:border-ignite-primary/30 transition-all overflow-hidden hover-lift flex flex-col"
    >
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-ignite-primary/10 group-hover:border-ignite-accent/30 transition-colors z-10" />
      <div className="relative aspect-[16/9] overflow-hidden bg-[#111] flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.thumbnail_url}
          alt={article.title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-transparent to-transparent" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <CategoryBadge type={article.type} />
          <span className="text-ignite-gray-700 text-[9px] font-mono flex items-center gap-1">
            <Calendar size={8} />
            {formatDate(article.published_at ?? article.created_at)}
          </span>
        </div>
        <h3 className="text-white font-black text-xs leading-snug line-clamp-2 group-hover:text-ignite-accent transition-colors flex-1 uppercase tracking-tight mb-2">
          {article.title}
        </h3>
        <p className="text-ignite-gray-700 text-[10px] leading-relaxed line-clamp-2">
          {article.description}
        </p>
      </div>
    </Link>
  );
}

export default function NewsSection() {
  const { t } = useI18n();
  const {
    handleSetNewsTypeFilter,
    filter,
    newsDataList,
    isLoadingNewsDataList,
    isFetchingNewsDataList,
    setNewsPage,
    newsSearch,
    handleNewsSearchChange,
  } = useNewsPublicContext();

  const NEWS_TYPE_OPTIONS = [
    { label: t('news.typeNews'), value: 'news', Icon: Newspaper },
    { label: t('news.typeProgram'), value: 'program', Icon: Flame },
  ];

  const articles = newsDataList?.data ?? [];
  const [featured, second, third, ...rest] = articles;

  return (
    <>
      {/* Filter + Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 reveal">
        <CInput
          value={newsSearch}
          onChange={(e) => handleNewsSearchChange(e.target.value)}
          placeholder={t('news.searchArticle')}
          className="sm:max-w-xs"
        />

        {/* Type filter pills */}
        <div className="flex items-center gap-2">
          {NEWS_TYPE_OPTIONS.map(({ label, value, Icon }) => {
            const active = filter.type === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => handleSetNewsTypeFilter(active ? null : { label, value })}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase tracking-widest transition-all clip-corner border ${
                  active
                    ? 'bg-ignite-primary text-ignite-900 border-ignite-primary shadow-[0_0_12px_rgba(255,107,0,0.4)]'
                    : 'bg-ignite-800 text-ignite-gray-200 border-ignite-700 hover:border-ignite-primary hover:text-ignite-primary'
                }`}
              >
                <Icon size={11} />
                {label}
                {active && <X size={10} className="ml-0.5 opacity-70" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        {isFetchingNewsDataList && !isLoadingNewsDataList && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-ignite-900/60 backdrop-blur-sm">
            <Loader2 size={32} className="animate-spin text-ignite-primary" />
          </div>
        )}

        {articles.length === 0 ? (
          <div className="text-center py-24 text-ignite-gray-800 text-sm font-black uppercase tracking-widest">
            {t('news.noArticles')}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Row 1: Featured + 2 side cards */}
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 reveal">
              {featured && <FeaturedCard article={featured} />}
              {(second || third) && (
                <div className="flex flex-col gap-4">
                  {second && <SideCard article={second} />}
                  {third && <SideCard article={third} />}
                </div>
              )}
            </div>

            {/* Row 2: remaining articles */}
            {rest.length > 0 && (
              <>
                <div className="w-full h-[1px] bg-ignite-700" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 reveal delay-100">
                  {rest.map((article) => (
                    <SmallCard key={article.id} article={article} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <PublicPagination meta={newsDataList?.meta} onPageChange={setNewsPage} />
    </>
  );
}
