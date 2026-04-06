'use client';
import { createContext, useContext, useState } from 'react';
import usePublicNewsList from '@/services/news/usePublicNewsList';

export type TNewsTab = 'news' | 'gallery' | 'videos';

const useNewsPublic = () => {
  const [activeTab, setActiveTab] = useState<TNewsTab>('news');
  const [page, setPage] = useState(1);

  const { data: newsList, isPending: isLoadingNews } = usePublicNewsList({
    params: { page, limit: 9 },
    enabled: activeTab === 'news',
  });

  return {
    activeTab,
    setActiveTab,
    newsList,
    isLoadingNews,
    page,
    setPage,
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
