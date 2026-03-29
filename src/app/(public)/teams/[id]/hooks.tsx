'use client';
import { createContext, useContext } from 'react';

const useTeamDetailPublic = () => {
  return {};
};

const TeamDetailPublicContext = createContext<ReturnType<typeof useTeamDetailPublic> | undefined>(
  undefined,
);
export const TeamDetailPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTeamDetailPublic();
  return (
    <TeamDetailPublicContext.Provider value={value}>{children}</TeamDetailPublicContext.Provider>
  );
};
export const useTeamDetailPublicContext = () => {
  const context = useContext(TeamDetailPublicContext);
  if (!context)
    throw new Error('TeamDetailPublicContext must be used within TeamDetailPublicProvider');
  return context;
};
export default useTeamDetailPublicContext;
