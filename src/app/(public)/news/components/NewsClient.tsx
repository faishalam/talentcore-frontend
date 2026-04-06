'use client';
import { Calendar, ChevronRight, ExternalLink, Images, Newspaper, Play } from 'lucide-react';
import Link from 'next/link';
import { useNewsPublicContext, type TNewsTab } from '../hooks';
import { TNewsList } from '@/services/news/types';
import { useReveal } from '@/utils/useReveal';

const TABS: { id: TNewsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'news', label: 'Latest News', icon: <Newspaper size={13} /> },
  { id: 'gallery', label: 'Gallery', icon: <Images size={13} /> },
  { id: 'videos', label: 'Videos', icon: <Play size={13} /> },
];

const MOCK_NEWS: TNewsList[] = [
  {
    id: '1',
    title: 'TalentCore Announces Season 4 Player Intake Program',
    slug: 'season-4-intake',
    thumbnail_url: 'https://picsum.photos/seed/tcnews1/800/450',
    created_at: '2026-03-15T00:00:00Z',
    content:
      'We are thrilled to open applications for our Season 4 intake, welcoming the next generation of esports professionals into our ecosystem.',
    status: 'published',
    author_id: '',
    updated_at: '',
  },
  {
    id: '2',
    title: 'New Training Facility Opens in Jakarta',
    slug: 'new-facility-jakarta',
    thumbnail_url: 'https://picsum.photos/seed/tcnews2/800/450',
    created_at: '2026-02-20T00:00:00Z',
    content:
      'TalentCore officially inaugurated its state-of-the-art training hub in South Jakarta, equipped with 60 high-performance gaming stations and a dedicated coaching suite.',
    status: 'published',
    author_id: '',
    updated_at: '',
  },
  {
    id: '3',
    title: 'Valorant Squad Reaches APAC Grand Finals',
    slug: 'valorant-apac-grand-finals',
    thumbnail_url: 'https://picsum.photos/seed/tcnews3/800/450',
    created_at: '2026-01-30T00:00:00Z',
    content:
      'After a grueling season, our Valorant squad has secured a spot in the APAC Challengers Grand Finals — a historic milestone for TalentCore.',
    status: 'published',
    author_id: '',
    updated_at: '',
  },
  {
    id: '4',
    title: 'Partnership: TalentCore × GameOn Energy',
    slug: 'gameon-partnership',
    thumbnail_url: 'https://picsum.photos/seed/tcnews4/800/450',
    created_at: '2025-12-10T00:00:00Z',
    content:
      'We are proud to announce a strategic partnership with GameOn Energy, supporting our athletes with premium nutrition and hydration solutions.',
    status: 'published',
    author_id: '',
    updated_at: '',
  },
  {
    id: '5',
    title: 'Mental Health & Wellness Program Launched',
    slug: 'wellness-program',
    thumbnail_url: 'https://picsum.photos/seed/tcnews5/800/450',
    created_at: '2025-11-28T00:00:00Z',
    content:
      'Recognizing the importance of mental well-being in competitive gaming, TalentCore launches a comprehensive psychology and wellness program for all registered talents.',
    status: 'published',
    author_id: '',
    updated_at: '',
  },
  {
    id: '6',
    title: '2025 Year in Review: Milestones & Achievements',
    slug: '2025-year-review',
    thumbnail_url: 'https://picsum.photos/seed/tcnews6/800/450',
    created_at: '2025-12-31T00:00:00Z',
    content:
      'Looking back at an incredible year of growth, championship runs, community building, and expanding our roster to 48 active talents across 3 game titles.',
    status: 'published',
    author_id: '',
    updated_at: '',
  },
];

const GALLERY_IMAGES = [
  { url: 'https://picsum.photos/seed/tcg1/900/600', caption: 'Valorant Boot Camp — Jakarta HQ' },
  { url: 'https://picsum.photos/seed/tcg2/600/800', caption: 'High-Performance Gaming Floor' },
  { url: 'https://picsum.photos/seed/tcg3/800/600', caption: 'Team Strategy Workshop' },
  { url: 'https://picsum.photos/seed/tcg4/900/500', caption: 'APAC Challengers 2025 Ceremony' },
  { url: 'https://picsum.photos/seed/tcg5/600/700', caption: 'Community Social Night' },
  { url: 'https://picsum.photos/seed/tcg6/800/600', caption: 'Dual-Monitor Training Stations' },
  { url: 'https://picsum.photos/seed/tcg7/900/600', caption: 'Award Night Gala 2025' },
  { url: 'https://picsum.photos/seed/tcg8/600/800', caption: 'Mental Coaching Session' },
  { url: 'https://picsum.photos/seed/tcg9/800/600', caption: 'Media Production Studio' },
];

const VIDEOS = [
  {
    id: 'v1',
    youtubeId: 'JGwWNGJdvx8',
    title: 'TalentCore — Season 4 Opening Highlights',
    date: 'Mar 2026',
  },
  {
    id: 'v2',
    youtubeId: 'VbfpW0pbvaU',
    title: 'Pre-Season Training Montage 2026',
    date: 'Jan 2026',
  },
  {
    id: 'v3',
    youtubeId: 'KZSMw_jQBeI',
    title: 'Rookie Spotlight — Road to Pro',
    date: 'Dec 2025',
  },
  {
    id: 'v4',
    youtubeId: 'oc3xTj1BKVY',
    title: 'Facility Tour: TalentCore HQ Jakarta',
    date: 'Nov 2025',
  },
  {
    id: 'v5',
    youtubeId: 'sFsC52Ry0ms',
    title: 'Championship Run — VCT Indonesia 2025',
    date: 'Oct 2025',
  },
  {
    id: 'v6',
    youtubeId: 'GibiNy4d4gc',
    title: '2025 Year in Review',
    date: 'Dec 2025',
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function NewsCard({ article }: { article: TNewsList }) {
  return (
    <div className="group relative bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/30 transition-all overflow-hidden hover-lift flex flex-col">
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#FF6B00]/10 group-hover:border-[#F5E600]/30 transition-colors z-10"></div>
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0A0A] flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.thumbnail_url}
          alt={article.title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent"></div>
      </div>
      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={11} className="text-[#FF6B00]" />
          <span className="text-[10px] text-[#666] font-medium">
            {formatDate(article.created_at)}
          </span>
        </div>
        <h3 className="text-white font-black text-sm leading-snug mb-3 line-clamp-2 group-hover:text-[#F5E600] transition-colors flex-1">
          {article.title}
        </h3>
        <p className="text-[#666] text-xs leading-relaxed line-clamp-2 mb-4">{article.content}</p>
        <Link
          href={`/news/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-[#FF6B00] text-[10px] font-black uppercase tracking-widest hover:gap-2.5 transition-all mt-auto"
        >
          Read More <ChevronRight size={10} />
        </Link>
      </div>
    </div>
  );
}

function NewsCardSkeleton() {
  return (
    <div className="bg-[#1C1C1C] border border-[#2A2A2A] overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-[#2A2A2A]"></div>
      <div className="p-5 space-y-3">
        <div className="h-3 bg-[#2A2A2A] rounded w-1/3"></div>
        <div className="h-4 bg-[#2A2A2A] rounded w-full"></div>
        <div className="h-4 bg-[#2A2A2A] rounded w-4/5"></div>
        <div className="h-3 bg-[#2A2A2A] rounded w-2/5 mt-4"></div>
      </div>
    </div>
  );
}

function GalleryGrid() {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {GALLERY_IMAGES.map((img, idx) => (
        <div
          key={idx}
          className="break-inside-avoid group relative overflow-hidden bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/30 transition-all"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.url}
            alt={img.caption}
            className="w-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-end p-4">
            <p className="text-white text-xs font-bold leading-snug">{img.caption}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function VideoCard({ video }: { video: (typeof VIDEOS)[0] }) {
  const thumbUrl = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  const ytUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  return (
    <a
      href={ytUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/30 hover-lift transition-all overflow-hidden"
    >
      <div className="relative aspect-video overflow-hidden bg-[#0A0A0A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbUrl}
          alt={video.title}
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
          <span className="text-[10px] text-[#666]">{video.date}</span>
          <ExternalLink
            size={10}
            className="text-[#444] group-hover:text-[#FF6B00] transition-colors"
          />
        </div>
        <h3 className="text-white font-bold text-xs leading-snug line-clamp-2 group-hover:text-[#F5E600] transition-colors">
          {video.title}
        </h3>
      </div>
    </a>
  );
}

export default function NewsClient() {
  const containerRef = useReveal();
  const { activeTab, setActiveTab, newsList, isLoadingNews } = useNewsPublicContext();
  const displayNews = newsList && newsList.length > 0 ? newsList : MOCK_NEWS;

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      {/* Hero */}
      <div className="relative z-10 pt-24 pb-0">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-[#1C1C1C] border border-[#FF6B00]/20 clip-corner mb-8 reveal-scale">
          <Newspaper size={12} className="text-[#FF6B00]" />
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.2em]">
            Media Center
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          NEWS &amp;
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#F5E600] to-[#FF9900]">
            MEDIA
          </span>
        </h1>
        <p className="text-[#888] max-w-xl text-base mb-12 reveal delay-100">
          Stay updated with the latest news, training highlights, gallery, and video content from
          TalentCore Esports Foundation.
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center border-b border-[#2A2A2A] reveal delay-200">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2 -mb-[1px] ${
                activeTab === tab.id
                  ? 'text-[#F5E600] border-[#F5E600]'
                  : 'text-[#666] border-transparent hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="relative z-10 py-12">
        {activeTab === 'news' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {isLoadingNews
              ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
              : displayNews.map((article) => <NewsCard key={article.id} article={article} />)}
          </div>
        )}

        {activeTab === 'gallery' && <GalleryGrid />}

        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VIDEOS.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
