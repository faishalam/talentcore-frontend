'use client';
import PublicPagination from '@/components/molecules/public-pagination';
import { useNewsPublicContext } from '../hooks';
import { Expand } from 'lucide-react';
import { useState } from 'react';
import CInput from '@/components/atoms/input';
import { useI18n } from '@/i18n/I18nProvider';
import { pickI18n } from '@/utils/pickI18n';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';

function LightboxModal({
  src,
  alt,
  title,
  onClose,
}: {
  src: string;
  alt: string;
  title: string;
  onClose: () => void;
}) {
  const { t } = useI18n();
  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-ignite-gray-400 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors"
        >
          {t('news.close')}
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="w-full max-h-[80vh] object-contain" />
        {title && (
          <p className="text-ignite-gray-400 text-xs font-bold mt-3 text-center tracking-wide">
            {title}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ImageSection() {
  const { t, locale } = useI18n();
  const {
    isLoadingGalleryDataList,
    isFetchingGalleryDataList,
    galleryDataList,
    setGalleryPage,
    gallerySearch,
    handleGallerySearchChange,
  } = useNewsPublicContext();
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; title: string } | null>(
    null,
  );

  const items = galleryDataList?.data ?? [];

  return (
    <>
      {lightbox && (
        <LightboxModal
          src={lightbox.src}
          alt={lightbox.alt}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}

      {/* Search */}
      <div className="mb-6">
        <CInput
          value={gallerySearch}
          onChange={(e) => handleGallerySearchChange(e.target.value)}
          placeholder={t('news.searchPhoto')}
          className="sm:max-w-xs"
        />
      </div>

      {isLoadingGalleryDataList ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className={`break-inside-avoid bg-ignite-800 animate-pulse ${i % 3 === 0 ? 'aspect-[4/3]' : i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-square'}`}
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-24 text-ignite-gray-800 text-sm font-black uppercase tracking-widest">
          {t('news.noPhotos')}
        </div>
      ) : (
        <div className="relative">
          {isFetchingGalleryDataList && !isLoadingGalleryDataList && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-ignite-900/60 backdrop-blur-sm">
              <Loader2 size={32} className="animate-spin text-ignite-primary" />
            </div>
          )}
          {/* Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3 reveal">
            {items.map((item, idx) => {
              const title = pickI18n(item.title, locale);
              const description = pickI18n(item.description, locale);
              return (
                <button
                  key={item.id}
                  type="button"
                  className="break-inside-avoid group relative w-full overflow-hidden bg-ignite-900 border border-ignite-700 hover:border-ignite-primary/40 transition-all block"
                  onClick={() =>
                    setLightbox({ src: item.content_url ?? item.thumbnail_url, alt: title, title })
                  }
                >
                  <Image
                    src={item.content_url ?? item.thumbnail_url}
                    alt={title}
                    className={`w-full object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ${idx % 4 === 0 ? 'aspect-[4/3]' : idx % 4 === 1 ? 'aspect-[3/4]' : idx % 4 === 2 ? 'aspect-square' : 'aspect-[16/9]'}`}
                    width={400}
                    height={400}
                  />

                  {/* Persistent bottom gradient with title & description */}
                  {(title || description) && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 pt-10 text-left transition-opacity duration-300 group-hover:opacity-0">
                      {title && (
                        <p className="text-white text-xs font-black uppercase tracking-widest line-clamp-1">
                          {title}
                        </p>
                      )}
                      {description && (
                        <p className="text-ignite-gray-300 text-[10px] mt-1 line-clamp-2 leading-snug">
                          {description}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 p-5 text-center">
                    <div className="w-8 h-8 border border-white/40 flex items-center justify-center">
                      <Expand size={14} className="text-white" />
                    </div>
                    {title && (
                      <p className="text-white text-[11px] font-black uppercase tracking-widest line-clamp-2">
                        {title}
                      </p>
                    )}
                    {description && (
                      <p className="text-ignite-gray-300 text-[10px] line-clamp-3 leading-relaxed max-w-xs">
                        {description}
                      </p>
                    )}
                  </div>

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-ignite-primary/20 group-hover:border-ignite-accent/60 transition-colors" />
                </button>
              );
            })}
          </div>

          <PublicPagination meta={galleryDataList?.meta} onPageChange={setGalleryPage} />
        </div>
      )}
    </>
  );
}
