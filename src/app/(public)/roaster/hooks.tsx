'use client';
import { createContext, useContext } from 'react';

const useTeamsPublic = () => {
  return {};
};

const TeamsPublicContext = createContext<ReturnType<typeof useTeamsPublic> | undefined>(undefined);
export const TeamsPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTeamsPublic();
  return <TeamsPublicContext.Provider value={value}>{children}</TeamsPublicContext.Provider>;
};
export const useTeamsPublicContext = () => {
  const context = useContext(TeamsPublicContext);
  if (!context) throw new Error('TeamsPublicContext must be used within TeamsPublicProvider');
  return context;
};
export default useTeamsPublicContext;
