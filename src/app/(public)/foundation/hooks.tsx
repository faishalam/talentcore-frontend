'use client';
import useLandingFoundation from '@/services/landing/useLandingFoundation';
import { createContext, useContext } from 'react';

const useFoundationPublic = () => {
  const { data: landingFoundationData, isPending: isLoadingFoundationData } =
    useLandingFoundation();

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
