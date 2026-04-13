'use client';
import { createContext, useContext } from 'react';
import { useParams } from 'next/navigation';
import useLandingNewsById from '@/services/landing/useLandingNewsById';

const useNewsDetail = () => {
  const { id } = useParams();
  const { data: newsDataById, isPending: isLoadingNewsDataById } = useLandingNewsById({
    params: {
      id: id as string,
    },
  });
  return {
    newsDataById,
    isLoadingNewsDataById,
  };
};

const NewsDetailContext = createContext<ReturnType<typeof useNewsDetail> | undefined>(undefined);

export const NewsDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useNewsDetail();
  return <NewsDetailContext.Provider value={value}>{children}</NewsDetailContext.Provider>;
};

export const useNewsDetailContext = () => {
  const context = useContext(NewsDetailContext);
  if (context === undefined)
    throw new Error('NewsDetailContext must be used within NewsDetailProvider');
  return context;
};

export default useNewsDetailContext;
