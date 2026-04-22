'use client';
import { useReveal } from '@/utils/useReveal';
import useNewsPublicContext from './hooks';
import HeroSection from './components/HeroSection';
import NewsSection from './components/NewsSection';
import VideoSection from './components/VideoSection';
import ImageSection from './components/ImageSection';

export default function NewsPage() {
  const { activeTab, newsDataList, galleryDataList } = useNewsPublicContext();
  const containerRef = useReveal([newsDataList, galleryDataList, activeTab]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      {/* Hero */}
      <HeroSection />

      {/* Tab Content */}
      <div className="relative z-10 py-12">
        {activeTab === 'news' && (
          <>
            <NewsSection />
          </>
        )}

        {activeTab === 'image' && (
          <>
            <ImageSection />
          </>
        )}

        {activeTab === 'video' && (
          <>
            <VideoSection />
          </>
        )}
      </div>
    </div>
  );
}
