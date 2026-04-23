'use client';
import { Images, Newspaper, Play } from 'lucide-react';
import useNewsPublicContext from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function HeroSection() {
  const { activeTab, setActiveTab } = useNewsPublicContext();
  const { t } = useI18n();

  const TABS: { id: null | string; label: string; icon: React.ReactNode }[] = [
    { id: 'news', label: t('news.tabLatest'), icon: <Newspaper size={13} /> },
    { id: 'image', label: t('news.tabImages'), icon: <Images size={13} /> },
    { id: 'video', label: t('news.tabVideos'), icon: <Play size={13} /> },
  ];
  return (
    <>
      <div className="relative z-10 pt-v pb-0">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-ignite-800 border border-ignite-primary/20 clip-corner mb-8 reveal-scale">
          <Newspaper size={12} className="text-ignite-primary" />
          <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.2em]">
            {t('news.mediaCenter')}
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          {t('news.title1')}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ignite-primary via-ignite-accent to-ignite-secondary">
            {t('news.title2')}
          </span>
        </h1>
        <p className="text-ignite-gray-400 max-w-xl text-base mb-12 reveal delay-100">
          {t('news.heroDesc')}
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center border-b border-ignite-700 reveal delay-200">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2 -mb-[1px] ${
                activeTab === tab.id
                  ? 'text-ignite-accent border-ignite-accent'
                  : 'text-ignite-gray-600 border-transparent hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
