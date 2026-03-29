'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useTeamList from '@/services/teams/useTeamList';
import useDeleteTeam from '@/services/teams/useDeleteTeam';
import { TTeamList } from '@/services/teams/types';
import { ColDef } from '@ag-grid-community/core';

const useTeamManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataTeamList, isPending: isLoadingTeamList } = useTeamList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteTeam, isPending: isLoadingDeleteTeam } = useDeleteTeam({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      toast.success('Team berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const teamColumnDefs = useMemo<ColDef<TTeamList>[]>(() => [], []);

  return {
    dataTeamList,
    isLoadingTeamList,
    mutateDeleteTeam,
    isLoadingDeleteTeam,
    teamColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const TeamManagementContext = createContext<ReturnType<typeof useTeamManagement> | undefined>(
  undefined,
);

export const TeamManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTeamManagement();
  return <TeamManagementContext.Provider value={value}>{children}</TeamManagementContext.Provider>;
};

export const useTeamManagementContext = () => {
  const context = useContext(TeamManagementContext);
  if (!context) throw new Error('TeamManagementContext must be used within TeamManagementProvider');
  return context;
};

export default useTeamManagementContext;
