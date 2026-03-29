'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useNewsList from '@/services/news/useNewsList';
import useDeleteNews from '@/services/news/useDeleteNews';
import { TNewsList } from '@/services/news/types';
import { ColDef } from '@ag-grid-community/core';

const useNewsManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataNewsList, isPending: isLoadingNewsList } = useNewsList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteNews, isPending: isLoadingDeleteNews } = useDeleteNews({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useNewsList'] });
      toast.success('News berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const newsColumnDefs = useMemo<ColDef<TNewsList>[]>(() => [], []);

  return {
    dataNewsList,
    isLoadingNewsList,
    mutateDeleteNews,
    isLoadingDeleteNews,
    newsColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const NewsManagementContext = createContext<ReturnType<typeof useNewsManagement> | undefined>(
  undefined,
);
export const NewsManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useNewsManagement();
  return <NewsManagementContext.Provider value={value}>{children}</NewsManagementContext.Provider>;
};
export const useNewsManagementContext = () => {
  const context = useContext(NewsManagementContext);
  if (!context) throw new Error('NewsManagementContext must be used within NewsManagementProvider');
  return context;
};
export default useNewsManagementContext;
