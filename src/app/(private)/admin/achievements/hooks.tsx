'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useAchievementList from '@/services/achievements/useAchievementList';
import useDeleteAchievement from '@/services/achievements/useDeleteAchievement';
import { TAchievementList } from '@/services/achievements/types';
import { ColDef, ICellRendererParams } from '@ag-grid-community/core';
import { Edit, Trash2 } from 'lucide-react';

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
        toast.success('Achievement deleted successfully');
      },
      onError: (error) => toast.error(error as string),
    });

  const achievementColumnDefs = useMemo<ColDef<TAchievementList>[]>(
    () => [
      { headerName: 'Title', field: 'title', flex: 1, minWidth: 200 },
      { headerName: 'Description', field: 'description', flex: 2, minWidth: 250 },
      {
        headerName: 'Date',
        field: 'date',
        width: 130,
        valueFormatter: (p) => (p.value ? new Date(p.value).toLocaleDateString('id-ID') : ''),
      },
      {
        headerName: 'Talents',
        field: 'talents',
        width: 100,
        valueFormatter: (p) => (p.value ? p.value.length.toString() : '0'),
      },
      {
        headerName: 'Created',
        field: 'created_at',
        width: 130,
        valueFormatter: (p) => (p.value ? new Date(p.value).toLocaleDateString('id-ID') : ''),
      },
      {
        headerName: '',
        field: 'id',
        width: 100,
        sortable: false,
        filter: false,
        cellRenderer: (params: ICellRendererParams<TAchievementList>) => {
          if (!params.data) return null;
          return (
            <div className="flex items-center gap-1 h-full">
              <button onClick={() => router.push(`/admin/achievements/${params.data!.id}`)} className="p-1.5 text-gray-400 hover:text-ignite-primary transition-colors" title="Edit"><Edit size={14} /></button>
              <button onClick={() => { if (confirm('Are you sure you want to delete achievement ini?')) mutateDeleteAchievement(params.data!.id); }} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors" title="Delete"><Trash2 size={14} /></button>
            </div>
          );
        },
      },
    ],
    [router, mutateDeleteAchievement],
  );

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
