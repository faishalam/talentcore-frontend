'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useMatchList from '@/services/matches/useMatchList';
import useDeleteMatch from '@/services/matches/useDeleteMatch';
import { TMatchList } from '@/services/matches/types';
import { ColDef } from '@ag-grid-community/core';

const useMatchManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataMatchList, isPending: isLoadingMatchList } = useMatchList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteMatch, isPending: isLoadingDeleteMatch } = useDeleteMatch({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      toast.success('Match berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const matchColumnDefs = useMemo<ColDef<TMatchList>[]>(() => [], []);

  return {
    dataMatchList,
    isLoadingMatchList,
    mutateDeleteMatch,
    isLoadingDeleteMatch,
    matchColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const MatchManagementContext = createContext<ReturnType<typeof useMatchManagement> | undefined>(
  undefined,
);
export const MatchManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMatchManagement();
  return (
    <MatchManagementContext.Provider value={value}>{children}</MatchManagementContext.Provider>
  );
};
export const useMatchManagementContext = () => {
  const context = useContext(MatchManagementContext);
  if (!context)
    throw new Error('MatchManagementContext must be used within MatchManagementProvider');
  return context;
};
export default useMatchManagementContext;
