'use client';
import useLandingMatches from '@/services/landing/useLandingMatches';
import useLandingMatchList from '@/services/landing/useLandingMatchList';
import useMatchSocket from '@/services/matches/useMatchSocket';
import { createContext, useContext, useState } from 'react';

type TStatusFilter = 'all' | 'live' | 'upcoming' | 'past';

const useMatchesPublic = () => {
  useMatchSocket();
  const { data: matchesData, isPending: isLoadingMatches } = useLandingMatches();

  const [listPage, setListPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<TStatusFilter>('all');

  const { data: matchListData, isPending: isLoadingMatchList } = useLandingMatchList({
    params: {
      page: listPage,
      limit: 10,
      ...(statusFilter !== 'all' && { status: statusFilter }),
    },
    enabled: true,
  });

  return {
    matchesData,
    isLoadingMatches,
    liveMatches: matchesData?.live ?? [],
    upcomingMatches: matchesData?.upcoming ?? [],
    pastMatches: matchesData?.past ?? [],
    matchListData,
    isLoadingMatchList,
    listPage,
    setListPage,
    statusFilter,
    setStatusFilter,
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
