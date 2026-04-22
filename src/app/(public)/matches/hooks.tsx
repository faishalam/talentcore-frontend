'use client';
import useLandingMatches from '@/services/landing/useLandingMatches';
import useMatchSocket from '@/services/matches/useMatchSocket';
import { createContext, useContext } from 'react';

const useMatchesPublic = () => {
  useMatchSocket();
  const { data: matchesData, isPending: isLoadingMatches } = useLandingMatches();

  return {
    matchesData,
    isLoadingMatches,
    liveMatches: matchesData?.live ?? [],
    upcomingMatches: matchesData?.upcoming ?? [],
    pastMatches: matchesData?.past ?? [],
  };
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
