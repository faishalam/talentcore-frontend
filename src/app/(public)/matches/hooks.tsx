'use client';
import { createContext, useContext } from 'react';

const useMatchesPublic = () => {
  return {};
};

const MatchesPublicContext = createContext<ReturnType<typeof useMatchesPublic> | undefined>(
  undefined,
);
export const MatchesPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMatchesPublic();
  return <MatchesPublicContext.Provider value={value}>{children}</MatchesPublicContext.Provider>;
};
export const useMatchesPublicContext = () => {
  const context = useContext(MatchesPublicContext);
  if (!context) throw new Error('MatchesPublicContext must be used within MatchesPublicProvider');
  return context;
};
export default useMatchesPublicContext;
