'use client';
import useLandingFoundation from '@/services/landing/useLandingFoundation';
import { useI18n } from '@/i18n/I18nProvider';
import { createContext, useContext } from 'react';

const useFoundationPublic = () => {
  const { locale } = useI18n();
  const { data: landingFoundationData, isPending: isLoadingFoundationData } = useLandingFoundation({
    params: { lang: locale },
  });

  return {
    landingFoundationData,
    isLoadingFoundationData,
  };
};

const FoundationPublicContext = createContext<ReturnType<typeof useFoundationPublic> | undefined>(
  undefined,
);
export const FoundationPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useFoundationPublic();
  return (
    <FoundationPublicContext.Provider value={value}>{children}</FoundationPublicContext.Provider>
  );
};
export const useFoundationPublicContext = () => {
  const context = useContext(FoundationPublicContext);
  if (!context)
    throw new Error('FoundationPublicContext must be used within FoundationPublicProvider');
  return context;
};
export default useFoundationPublicContext;
