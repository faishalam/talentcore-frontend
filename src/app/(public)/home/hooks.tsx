'use client';
import useLandingHome from '@/services/landing/useLandingHome';
import { createContext, useContext } from 'react';

const useHomePublic = () => {
  const { data: landingHomeData, isPending: isLoadingHomeData } = useLandingHome();

  return {
    landingHomeData,
    isLoadingHomeData,
  };
};

const HomePublicContext = createContext<ReturnType<typeof useHomePublic> | undefined>(undefined);
export const HomePublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useHomePublic();
  return <HomePublicContext.Provider value={value}>{children}</HomePublicContext.Provider>;
};
export const useHomePublicContext = () => {
  const context = useContext(HomePublicContext);
  if (!context) throw new Error('HomePublicContext must be used within HomePublicProvider');
  return context;
};
export default useHomePublicContext;
