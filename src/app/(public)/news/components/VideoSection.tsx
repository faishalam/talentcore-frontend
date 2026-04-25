'use client';
import { ExternalLink, Loader2, Play } from 'lucide-react';
import useNewsPublicContext from '../hooks';
import NewsCardSkeleton from './NewsSkeleton';
import PublicPagination from '@/components/molecules/public-pagination';
import formatDate from '@/utils/formatDate';
import CInput from '@/components/atoms/input';
import { useI18n } from '@/i18n/I18nProvider';
import { pickI18n } from '@/utils/pickI18n';
import Image from 'next/image';
import { buildYoutubeThumbnailUrl } from '@/utils/youtube';

export default function VideoSection() {
  const { t, locale } = useI18n();
  const {
    galleryDataList,
    isLoadingGalleryDataList,
    isFetchingGalleryDataList,
    setGalleryPage,
    gallerySearch,
    handleGallerySearchChange,
  } = useNewsPublicContext();
  return (
    <>
      {/* Search */}
      <div className="mb-6">
        <CInput
          value={gallerySearch}
          onChange={(e) => handleGallerySearchChange(e.target.value)}
          placeholder={t('news.searchVideo')}
          className="sm:max-w-xs"
        />
      </div>
      <div className="relative">
        {isFetchingGalleryDataList && !isLoadingGalleryDataList && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-ignite-900/60 backdrop-blur-sm">
            <Loader2 size={32} className="animate-spin text-ignite-primary" />
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
          {isLoadingGalleryDataList
            ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
            : (galleryDataList?.data ?? []).map((item) => {
                const title = pickI18n(item.title, locale);
                const thumb =
                  item.thumbnail_url || buildYoutubeThumbnailUrl(item.content_url ?? '') || '';
                return (
                  <a
                    href={item.content_url ?? '#'}
                    target="_blank"
                    key={item?.id}
                    rel="noopener noreferrer"
                    className="group relative block bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/30 hover-lift transition-all overflow-hidden"
                  >
                    <div className="relative aspect-video overflow-hidden bg-ignite-900">
                      {thumb && (
                        <Image
                          src={thumb}
                          alt={title}
                          fill
                          unoptimized
                          className="object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-ignite-primary/90 flex items-center justify-center group-hover:bg-ignite-primary group-hover:scale-110 transition-all shadow-lg">
                          <Play size={20} className="text-white fill-white ml-1" />
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-ignite-800 via-transparent to-transparent"></div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-ignite-gray-600">
                          {formatDate(item.created_at)}
                        </span>
                        <ExternalLink
                          size={10}
                          className="text-ignite-gray-800 group-hover:text-ignite-primary transition-colors"
                        />
                      </div>
                      <h3 className="text-white font-bold text-xs leading-snug line-clamp-2 group-hover:text-ignite-accent transition-colors">
                        {title}
                      </h3>
                    </div>
                  </a>
                );
              })}
        </div>
        <PublicPagination meta={galleryDataList?.meta} onPageChange={setGalleryPage} />
      </div>
    </>
  );
}
