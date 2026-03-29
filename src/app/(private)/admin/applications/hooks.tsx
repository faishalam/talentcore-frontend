'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useApplicationList from '@/services/applications/useApplicationList';
import useDeleteApplication from '@/services/applications/useDeleteApplication';
import { TApplicationList } from '@/services/applications/types';
import { ColDef } from '@ag-grid-community/core';

const useApplicationManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataApplicationList, isPending: isLoadingApplicationList } = useApplicationList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteApplication, isPending: isLoadingDeleteApplication } =
    useDeleteApplication({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useApplicationList'] });
        toast.success('Application berhasil dihapus');
      },
      onError: (error) => toast.error(error as string),
    });

  const applicationColumnDefs = useMemo<ColDef<TApplicationList>[]>(() => [], []);

  return {
    dataApplicationList,
    isLoadingApplicationList,
    mutateDeleteApplication,
    isLoadingDeleteApplication,
    applicationColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const ApplicationManagementContext = createContext<
  ReturnType<typeof useApplicationManagement> | undefined
>(undefined);
export const ApplicationManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useApplicationManagement();
  return (
    <ApplicationManagementContext.Provider value={value}>
      {children}
    </ApplicationManagementContext.Provider>
  );
};
export const useApplicationManagementContext = () => {
  const context = useContext(ApplicationManagementContext);
  if (!context)
    throw new Error(
      'ApplicationManagementContext must be used within ApplicationManagementProvider',
    );
  return context;
};
export default useApplicationManagementContext;
