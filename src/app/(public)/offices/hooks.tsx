'use client';
import { createContext, useContext } from 'react';

const useOfficesPublic = () => {
  return {};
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
  if (!context) throw new Error('OfficesPublicContext must be used within OfficesPublicProvider');
  return context;
};
export default useOfficesPublicContext;
