import { ExternalLink, Play } from 'lucide-react';
import useNewsPublicContext from '../hooks';
import NewsCardSkeleton from './NewsSkeleton';
import PublicPagination from '@/components/molecules/public-pagination';
import formatDate from '@/utils/formatDate';
import CInput from '@/components/atoms/input';

export default function VideoSection() {
  const {
    galleryDataList,
    isLoadingGalleryDataList,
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
          placeholder="Cari video"
          className="sm:max-w-xs"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
        {isLoadingGalleryDataList
          ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
          : (galleryDataList?.data ?? []).map((item) => (
              <a
                href={item.content_url ?? '#'}
                target="_blank"
                key={item?.id}
                rel="noopener noreferrer"
                className="group relative block bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/30 hover-lift transition-all overflow-hidden"
              >
                <div className="relative aspect-video overflow-hidden bg-[#0A0A0A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumbnail_url}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#FF6B00]/90 flex items-center justify-center group-hover:bg-[#FF6B00] group-hover:scale-110 transition-all shadow-lg">
                      <Play size={20} className="text-white fill-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent"></div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-[#666]">{formatDate(item.created_at)}</span>
                    <ExternalLink
                      size={10}
                      className="text-[#444] group-hover:text-[#FF6B00] transition-colors"
                    />
                  </div>
                  <h3 className="text-white font-bold text-xs leading-snug line-clamp-2 group-hover:text-[#F5E600] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </a>
            ))}
      </div>
      <PublicPagination meta={galleryDataList?.meta} onPageChange={setGalleryPage} />
    </>
  );
}
