'use client';

import { Image as ImageIcon, Video } from 'lucide-react';
import useGlobalContext from '../../hooks';
import useGalleryPageContext from './hooks';
import ImageTab from './components/ImageTab';
import VideoTab from './components/VideoTab';
import GalleryStatistics from './components/GalleryStatistics';
import GalleryListSkeleton from './components/GalleryListSkeleton';

export default function GalleryPage() {
  const { isLoadingDataProfile } = useGlobalContext();
  const { activeTab, setActiveTab } = useGalleryPageContext();

  if (isLoadingDataProfile) {
    return <GalleryListSkeleton />;
  }

  const tabs: Array<{ key: typeof activeTab; label: string; icon: React.ReactNode }> = [
    { key: 'image', label: 'Images', icon: <ImageIcon size={14} /> },
    { key: 'video', label: 'Videos', icon: <Video size={14} /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-[2px] bg-gradient-to-r from-ignite-primary to-ignite-secondary" />
          <span className="text-ignite-secondary text-[10px] font-black uppercase italic tracking-[0.3em]">
            Gallery CMS
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter">
          Gallery
        </h1>
        <p className="text-slate-300 text-sm leading-relaxed mt-1 max-w-2xl">
          Manage public gallery items. Images are stored in MinIO; videos are embedded directly from
          YouTube via URL.
        </p>
      </div>

      <GalleryStatistics />

      <div className="bg-ignite-800 border border-ignite-700">
        <div className="flex">
          {tabs.map((t) => {
            const isActive = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`relative flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive ? 'text-ignite-primary' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.icon}
                {t.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ignite-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'image' ? <ImageTab /> : <VideoTab />}
    </div>
  );
}
