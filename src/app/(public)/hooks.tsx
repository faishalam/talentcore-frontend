'use client';
import { createContext, useContext } from 'react';

const usePublic = () => {
  return {};
};

const PublicContext = createContext<ReturnType<typeof usePublic> | undefined>(undefined);

export const PublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = usePublic();
  return <PublicContext.Provider value={value}>{children}</PublicContext.Provider>;
};

export const usePublicContext = () => {
  const context = useContext(PublicContext);
  if (!context) throw new Error('PublicContext must be used within PublicProvider');
  return context;
};

export default usePublicContext;
