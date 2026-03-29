'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useGameList from '@/services/games/useGameList';
import useDeleteGame from '@/services/games/useDeleteGame';
import { TGameList } from '@/services/games/types';
import { ColDef } from '@ag-grid-community/core';

const useGameManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataGameList, isPending: isLoadingGameList } = useGameList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteGame, isPending: isLoadingDeleteGame } = useDeleteGame({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      toast.success('Game berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const gameColumnDefs = useMemo<ColDef<TGameList>[]>(() => [], []);

  return {
    dataGameList,
    isLoadingGameList,
    mutateDeleteGame,
    isLoadingDeleteGame,
    gameColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const GameManagementContext = createContext<ReturnType<typeof useGameManagement> | undefined>(
  undefined,
);
export const GameManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGameManagement();
  return <GameManagementContext.Provider value={value}>{children}</GameManagementContext.Provider>;
};
export const useGameManagementContext = () => {
  const context = useContext(GameManagementContext);
  if (!context) throw new Error('GameManagementContext must be used within GameManagementProvider');
  return context;
};
export default useGameManagementContext;
