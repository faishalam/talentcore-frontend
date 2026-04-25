'use client';
import { createContext, useContext, useCallback, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import useLandingNews from '@/services/landing/useLandingNews';
import useLandingGallery from '@/services/landing/useLandingGallery';
import { useDebounce } from '@/utils/useDebounce';

const VALID_SECTIONS = ['news', 'image', 'video'] as const;
type Section = (typeof VALID_SECTIONS)[number];

const useNewsPublic = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawSection = searchParams.get('section');
  const activeTab: Section =
    rawSection && VALID_SECTIONS.includes(rawSection as Section) ? (rawSection as Section) : 'news';

  const [newsPage, setNewsPage] = useState(1);
  const [galleryPage, setGalleryPage] = useState(1);
  const [filter, setFilter] = useState<{ type: string | null }>({ type: 'news' });
  const [newsSearch, setNewsSearch] = useState('');
  const [gallerySearch, setGallerySearch] = useState('');

  const debouncedNewsSearch = useDebounce(newsSearch, 500);
  const debouncedGallerySearch = useDebounce(gallerySearch, 500);

  const handleSetActiveTab = useCallback(
    (tab: string | null) => {
      const section = tab && VALID_SECTIONS.includes(tab as Section) ? tab : 'news';
      router.push(`/news?section=${section}`, { scroll: false });
      setNewsPage(1);
      setGalleryPage(1);
    },
    [router],
  );

  const handleSetNewsTypeFilter = (opt: { label: string; value: string } | null) => {
    if (!opt) return;
    setFilter({ type: opt.value });
    setNewsPage(1);
  };

  const handleNewsSearchChange = (value: string) => {
    setNewsSearch(value);
    setNewsPage(1);
  };

  const handleGallerySearchChange = (value: string) => {
    setGallerySearch(value);
    setGalleryPage(1);
  };

  const {
    data: newsDataList,
    isPending: isLoadingNewsDataList,
    isFetching: isFetchingNewsDataList,
  } = useLandingNews({
    params: { page: newsPage, limit: 9, type: filter.type ?? 'news', search: debouncedNewsSearch },
  });

  const GALLERY_TABS: string[] = ['image', 'video'];
  const galleryType = GALLERY_TABS.includes(activeTab) ? activeTab : null;

  const {
    data: galleryDataList,
    isPending: isLoadingGalleryDataList,
    isFetching: isFetchingGalleryDataList,
  } = useLandingGallery({
    params: { page: galleryPage, limit: 9, type: galleryType, search: debouncedGallerySearch },
  });

  return {
    activeTab,
    setActiveTab: handleSetActiveTab,
    newsPage,
    setNewsPage,
    galleryPage,
    setGalleryPage,
    filter,
    handleSetNewsTypeFilter,
    newsSearch,
    handleNewsSearchChange,
    gallerySearch,
    handleGallerySearchChange,
    newsDataList,
    isLoadingNewsDataList,
    isFetchingNewsDataList,
    galleryDataList,
    isLoadingGalleryDataList,
    isFetchingGalleryDataList,
  };
};

const NewsPublicContext = createContext<ReturnType<typeof useNewsPublic> | undefined>(undefined);

export const NewsPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useNewsPublic();
  return <NewsPublicContext.Provider value={value}>{children}</NewsPublicContext.Provider>;
};

export const useNewsPublicContext = () => {
  const context = useContext(NewsPublicContext);
  if (context === undefined)
    throw new Error('NewsPublicContext must be used within NewsPublicProvider');
  return context;
};

export default useNewsPublicContext;
