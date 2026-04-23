'use client';
import { useReveal } from '@/utils/useReveal';
import useNewsDetailContext from './hooks';
import formatDate from '@/utils/formatDate';
import Link from 'next/link';
import { ArrowLeft, Calendar, Newspaper, User } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

function ArticleDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      {/* breadcrumb */}
      <div className="h-4 w-48 bg-ignite-800 rounded" />
      {/* hero image */}
      <div className="w-full aspect-[21/9] bg-ignite-800" />
      {/* meta */}
      <div className="flex gap-4">
        <div className="h-3 w-32 bg-ignite-800 rounded" />
        <div className="h-3 w-24 bg-ignite-800 rounded" />
      </div>
      {/* title */}
      <div className="space-y-3">
        <div className="h-10 bg-ignite-800 rounded w-4/5" />
        <div className="h-10 bg-ignite-800 rounded w-3/5" />
      </div>
      {/* description */}
      <div className="space-y-2">
        <div className="h-4 bg-ignite-800 rounded w-full" />
        <div className="h-4 bg-ignite-800 rounded w-11/12" />
        <div className="h-4 bg-ignite-800 rounded w-4/5" />
      </div>
      {/* content lines */}
      {[90, 85, 95, 88, 92, 87, 93, 86].map((w, i) => (
        <div key={i} className="h-4 bg-ignite-800 rounded" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

export default function NewsDetailPage() {
  const { newsDataById, isLoadingNewsDataById } = useNewsDetailContext();
  const { t } = useI18n();
  const containerRef = useReveal([newsDataById]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Top accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-ignite-primary/40 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        {isLoadingNewsDataById ? (
          <ArticleDetailSkeleton />
        ) : !newsDataById ? (
          <div className="flex flex-col items-center justify-center py-40 space-y-4">
            <div className="w-16 h-16 border border-ignite-700 flex items-center justify-center">
              <Newspaper size={28} className="text-ignite-gray-800" />
            </div>
            <p className="text-ignite-gray-700 text-sm font-black uppercase tracking-widest">
              {t('news.articleNotFound')}
            </p>
            <Link
              href="/news?section=news"
              className="flex items-center gap-2 text-ignite-primary text-xs font-black uppercase tracking-widest hover:gap-3 transition-all"
            >
              <ArrowLeft size={12} /> {t('news.backToNews')}
            </Link>
          </div>
        ) : (
          <>
            {/* Breadcrumb / Back */}
            <div className="flex items-center gap-3 mb-10 reveal">
              <Link
                href="/news?section=news"
                className="group flex items-center gap-2 text-ignite-gray-700 hover:text-ignite-primary text-[10px] font-black uppercase tracking-widest transition-colors"
              >
                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                {t('news.mediaCenter')}
              </Link>
              <span className="text-ignite-700">/</span>
              <span className="text-ignite-gray-800 text-[10px] font-black uppercase tracking-widest truncate max-w-xs">
                {newsDataById.title}
              </span>
            </div>

            {/* Category badge */}
            <div className="mb-6 reveal">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-ignite-accent/30 bg-ignite-accent/8 text-ignite-accent text-[9px] font-black uppercase tracking-widest clip-corner">
                <Newspaper size={9} />
                {newsDataById.type === 'news' ? t('news.typeNews') : t('news.typeProgram')}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[1.05] mb-6 reveal">
              {newsDataById.title}
            </h1>

            {/* Description */}
            <p className="text-ignite-gray-400 text-base leading-relaxed mb-8 max-w-2xl reveal delay-100">
              {newsDataById.description}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-5 mb-10 pb-8 border-b border-ignite-800 reveal delay-200">
              <div className="flex items-center gap-2 text-ignite-gray-700 text-[10px] font-bold uppercase tracking-widest">
                <Calendar size={11} className="text-ignite-primary" />
                {formatDate(newsDataById.published_at ?? newsDataById.created_at)}
              </div>
              <div className="flex items-center gap-2 text-ignite-gray-700 text-[10px] font-bold uppercase tracking-widest">
                <User size={11} className="text-ignite-primary" />
                {newsDataById.creator?.username}
              </div>
            </div>

            {/* Featured Image */}
            {newsDataById.thumbnail_url && (
              <div className="relative w-full overflow-hidden mb-12 reveal">
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-ignite-primary z-10" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary z-10" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-ignite-accent z-10" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-ignite-accent z-10" />

                {/* Top gradient accent */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ignite-primary/60 to-transparent z-10" />

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={newsDataById.thumbnail_url}
                  alt={newsDataById.title}
                  className="w-full aspect-[21/9] object-cover"
                />

                {/* Bottom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ignite-900/60 via-transparent to-transparent" />
              </div>
            )}

            {/* Article Content */}
            {newsDataById.content && (
              <div className="reveal delay-100">
                {/* HUD top border */}
                <div className="relative mb-8">
                  <div className="absolute -top-px left-0 w-full h-[1px] bg-gradient-to-r from-ignite-primary/40 via-ignite-accent/20 to-transparent" />
                  <div className="absolute top-0 left-0 w-2 h-6 bg-ignite-primary" />
                  <p className="pl-5 text-[9px] font-black uppercase tracking-[0.3em] text-ignite-primary">
                    {t('news.fullArticle')}
                  </p>
                </div>

                <div
                  className="
                    prose-article
                    text-ignite-gray-200 leading-loose text-[15px]
                    [&_h1]:text-white [&_h1]:font-black [&_h1]:uppercase [&_h1]:tracking-tight [&_h1]:text-3xl [&_h1]:mt-10 [&_h1]:mb-4
                    [&_h2]:text-white [&_h2]:font-black [&_h2]:uppercase [&_h2]:tracking-tight [&_h2]:text-2xl [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:border-l-2 [&_h2]:border-ignite-primary [&_h2]:pl-4
                    [&_h3]:text-ignite-accent [&_h3]:font-bold [&_h3]:uppercase [&_h3]:tracking-wider [&_h3]:text-base [&_h3]:mt-6 [&_h3]:mb-2
                    [&_p]:mb-5 [&_p]:leading-relaxed
                    [&_strong]:text-white [&_strong]:font-bold
                    [&_em]:text-ignite-gray-400 [&_em]:italic
                    [&_a]:text-ignite-primary [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-ignite-accent
                    [&_ul]:list-none [&_ul]:space-y-1.5 [&_ul]:my-4
                    [&_ul_li]:relative [&_ul_li]:pl-5 [&_ul_li]:before:content-['▸'] [&_ul_li]:before:absolute [&_ul_li]:before:left-0 [&_ul_li]:before:text-ignite-primary [&_ul_li]:before:text-xs
                    [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-1.5 [&_ol]:my-4 [&_ol]:text-ignite-gray-400
                    [&_blockquote]:border-l-2 [&_blockquote]:border-ignite-primary [&_blockquote]:pl-5 [&_blockquote]:my-6 [&_blockquote]:text-ignite-gray-600 [&_blockquote]:italic
                    [&_img]:w-full [&_img]:my-6 [&_img]:border [&_img]:border-ignite-700
                    [&_hr]:border-ignite-800 [&_hr]:my-8
                    [&_code]:bg-ignite-800 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-ignite-accent [&_code]:text-xs [&_code]:font-mono
                    [&_pre]:bg-ignite-800 [&_pre]:p-4 [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-ignite-700
                  "
                  dangerouslySetInnerHTML={{ __html: newsDataById.content }}
                />
              </div>
            )}

            {/* Footer nav */}
            <div className="mt-16 pt-8 border-t border-ignite-800 flex items-center justify-between reveal">
              <Link
                href="/news?section=news"
                className="group flex items-center gap-2 px-5 py-2.5 border border-ignite-700 hover:border-ignite-primary/40 text-ignite-gray-700 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all clip-corner"
              >
                <ArrowLeft size={11} className="group-hover:-translate-x-1 transition-transform" />
                {t('news.allArticles')}
              </Link>
              <div className="flex items-center gap-2 text-ignite-gray-900 text-[9px] font-black uppercase tracking-widest">
                <div className="w-1 h-1 bg-ignite-primary" />
                {t('news.talentCoreMedia')}
                <div className="w-1 h-1 bg-ignite-accent" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
