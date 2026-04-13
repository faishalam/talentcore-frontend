'use client';
import { createContext, useContext } from 'react';
import useLandingOffices from '@/services/landing/useLandingOffices';

const useOfficesPublic = () => {
  const { data: officesDataList, isPending: isLoadingOfficesDataList } = useLandingOffices();

  return {
    officesDataList,
    isLoadingOfficesDataList,
  };
};

const OfficesPublicContext = createContext<ReturnType<typeof useOfficesPublic> | undefined>(
  undefined,
);

export const OfficesPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useOfficesPublic();
  return <OfficesPublicContext.Provider value={value}>{children}</OfficesPublicContext.Provider>;
};

export const useOfficesPublicContext = () => {
  const context = useContext(OfficesPublicContext);
  if (context === undefined)
    throw new Error('OfficesPublicContext must be used within OfficesPublicProvider');
  return context;
};

export default useOfficesPublicContext;
