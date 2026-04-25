'use client';
import { createContext, useContext, useState } from 'react';
import useLandingMatchList from '@/services/landing/useLandingMatchList';
import { TLandingMatchListItem } from '@/services/landing/types';

type TStatusFilter = 'all' | 'live' | 'upcoming' | 'past';

const useMatchList = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<TStatusFilter>('all');

  const { data: matchListData, isPending: isLoadingMatchList } = useLandingMatchList({
    params: {
      page,
      limit: 10,
      ...(statusFilter !== 'all' && { status: statusFilter }),
    },
    enabled: true,
  });

  return {
    matchListData,
    isLoadingMatchList,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
  };
};

const MatchListContext = createContext<ReturnType<typeof useMatchList> | undefined>(undefined);

export const MatchListProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMatchList();
  return <MatchListContext.Provider value={value}>{children}</MatchListContext.Provider>;
};

export const useMatchListContext = () => {
  const context = useContext(MatchListContext);
  if (!context) throw new Error('MatchListContext must be used within MatchListProvider');
  return context;
};

export default useMatchListContext;
