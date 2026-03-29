'use client';
import { createContext, useContext } from 'react';

const useNewsArticlePublic = () => {
  return {};
};

const NewsArticlePublicContext = createContext<ReturnType<typeof useNewsArticlePublic> | undefined>(
  undefined,
);
export const NewsArticlePublicProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useNewsArticlePublic();
  return (
    <NewsArticlePublicContext.Provider value={value}>{children}</NewsArticlePublicContext.Provider>
  );
};
export const useNewsArticlePublicContext = () => {
  const context = useContext(NewsArticlePublicContext);
  if (!context)
    throw new Error('NewsArticlePublicContext must be used within NewsArticlePublicProvider');
  return context;
};
export default useNewsArticlePublicContext;
