'use client';
import { useReveal } from '@/utils/useReveal';
import useNewsPublicContext from './hooks';
import HeroSection from './components/HeroSection';
import NewsSection from './components/NewsSection';
import VideoSection from './components/VideoSection';
import ImageSection from './components/ImageSection';
import { Loader2 } from 'lucide-react';

export default function NewsPage() {
  const {
    activeTab,
    newsDataList,
    galleryDataList,
    isLoadingNewsDataList,
    isLoadingGalleryDataList,
  } = useNewsPublicContext();
  const containerRef = useReveal([newsDataList, galleryDataList, activeTab]);

  const isLoadingTab =
    (activeTab === 'news' && isLoadingNewsDataList) ||
    (['image', 'video'].includes(activeTab) && isLoadingGalleryDataList);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      {/* Hero */}
      <HeroSection />

      {/* Tab Content */}
      <div className="relative z-10 py-12">
        {isLoadingTab ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 size={40} className="animate-spin text-ignite-primary" />
          </div>
        ) : (
          <>
            {activeTab === 'news' && <NewsSection />}
            {activeTab === 'image' && <ImageSection />}
            {activeTab === 'video' && <VideoSection />}
          </>
        )}
      </div>
    </div>
  );
}
