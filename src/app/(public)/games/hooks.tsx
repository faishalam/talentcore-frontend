'use client';
import { createContext, useContext, useState } from 'react';
import { useDebounce } from '@/utils/useDebounce';
import useLandingGame from '@/services/landing/useLandingGames';

const LIMIT = 2;

const useGamesPublic = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: gamesDataList, isPending: isLoadingGamesDataList } = useLandingGame({
    params: { page, limit: LIMIT, search: debouncedSearch },
  });

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return {
    isLoadingGamesDataList,
    gamesDataList,
    page,
    setPage,
    search,
    handleSearchChange,
  };
};

const GamesPublicContext = createContext<ReturnType<typeof useGamesPublic> | undefined>(undefined);
export const GamesPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGamesPublic();
  return <GamesPublicContext.Provider value={value}>{children}</GamesPublicContext.Provider>;
};
export const useGamesPublicContext = () => {
  const context = useContext(GamesPublicContext);
  if (!context) throw new Error('GamesPublicContext must be used within GamesPublicProvider');
  return context;
};
export default useGamesPublicContext;
