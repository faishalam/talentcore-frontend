'use client';
import { createContext, useContext } from 'react';

const useNewsPublic = () => {
  return {};
};

const NewsPublicContext = createContext<ReturnType<typeof useNewsPublic> | undefined>(undefined);
export const NewsPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useNewsPublic();
  return <NewsPublicContext.Provider value={value}>{children}</NewsPublicContext.Provider>;
};
export const useNewsPublicContext = () => {
  const context = useContext(NewsPublicContext);
  if (!context) throw new Error('NewsPublicContext must be used within NewsPublicProvider');
  return context;
};
export default useNewsPublicContext;
