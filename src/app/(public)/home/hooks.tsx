'use client';
import useLandingHome from '@/services/landing/useLandingHome';
import { useI18n } from '@/i18n/I18nProvider';
import { createContext, useContext } from 'react';

const useHomePublic = () => {
  const { locale } = useI18n();
  const { data: landingHomeData, isPending: isLoadingHomeData } = useLandingHome({
    params: { lang: locale },
  });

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
