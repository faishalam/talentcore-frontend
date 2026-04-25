'use client';
import { useDebounce } from '@/utils/useDebounce';
import { createContext, useContext, useState } from 'react';
import { TLandingTalent } from '@/services/landing/types';
import useLandingGame from '@/services/landing/useLandingGames';
import useLandingTalents from '@/services/landing/useLandingTalents';

const LIMIT = 4;

const useRoasterPublic = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const [selectedPlayer, setSelectedPlayer] = useState<TLandingTalent | null>(null);
  const debouncedSearch = useDebounce(search, 500);

  const [filter, setFilter] = useState<{ game: string | null }>({
    game: null,
  });

  const { data: gameDataList } = useLandingGame({
    params: { page: 1, limit: 100 },
  });

  const { data: talentDataList, isPending: isLoadingTalentDataList } = useLandingTalents({
    params: {
      page,
      limit: LIMIT,
      search: debouncedSearch,
      game: filter.game || undefined,
    },
  });

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return {
    isLoadingTalentDataList,
    talentDataList,
    gameDataList,
    filter,
    setFilter,
    selectedPlayer,
    setSelectedPlayer,
    page,
    setPage,
    search,
    handleSearchChange,
  };
};

const RoasterPublicContext = createContext<ReturnType<typeof useRoasterPublic> | undefined>(
  undefined,
);
export const RoasterPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useRoasterPublic();
  return <RoasterPublicContext.Provider value={value}>{children}</RoasterPublicContext.Provider>;
};
export const useRoasterPublicContext = () => {
  const context = useContext(RoasterPublicContext);
  if (!context) throw new Error('RoasterPublicContext must be used within RoasterPublicProvider');
  return context;
};
export default useRoasterPublicContext;
