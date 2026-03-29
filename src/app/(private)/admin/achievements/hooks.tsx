'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useAchievementList from '@/services/achievements/useAchievementList';
import useDeleteAchievement from '@/services/achievements/useDeleteAchievement';
import { TAchievementList } from '@/services/achievements/types';
import { ColDef } from '@ag-grid-community/core';

const useAchievementManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataAchievementList, isPending: isLoadingAchievementList } = useAchievementList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteAchievement, isPending: isLoadingDeleteAchievement } =
    useDeleteAchievement({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useAchievementList'] });
        toast.success('Achievement berhasil dihapus');
      },
      onError: (error) => toast.error(error as string),
    });

  const achievementColumnDefs = useMemo<ColDef<TAchievementList>[]>(() => [], []);

  return {
    dataAchievementList,
    isLoadingAchievementList,
    mutateDeleteAchievement,
    isLoadingDeleteAchievement,
    achievementColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const AchievementManagementContext = createContext<
  ReturnType<typeof useAchievementManagement> | undefined
>(undefined);
export const AchievementManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useAchievementManagement();
  return (
    <AchievementManagementContext.Provider value={value}>
      {children}
    </AchievementManagementContext.Provider>
  );
};
export const useAchievementManagementContext = () => {
  const context = useContext(AchievementManagementContext);
  if (!context)
    throw new Error(
      'AchievementManagementContext must be used within AchievementManagementProvider',
    );
  return context;
};
export default useAchievementManagementContext;
