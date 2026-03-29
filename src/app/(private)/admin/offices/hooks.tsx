'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useOfficeList from '@/services/offices/useOfficeList';
import useDeleteOffice from '@/services/offices/useDeleteOffice';
import { TOfficeList } from '@/services/offices/types';
import { ColDef } from '@ag-grid-community/core';

const useOfficeManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataOfficeList, isPending: isLoadingOfficeList } = useOfficeList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteOffice, isPending: isLoadingDeleteOffice } = useDeleteOffice({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useOfficeList'] });
      toast.success('Office berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const officeColumnDefs = useMemo<ColDef<TOfficeList>[]>(() => [], []);

  return {
    dataOfficeList,
    isLoadingOfficeList,
    mutateDeleteOffice,
    isLoadingDeleteOffice,
    officeColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const OfficeManagementContext = createContext<ReturnType<typeof useOfficeManagement> | undefined>(
  undefined,
);
export const OfficeManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useOfficeManagement();
  return (
    <OfficeManagementContext.Provider value={value}>{children}</OfficeManagementContext.Provider>
  );
};
export const useOfficeManagementContext = () => {
  const context = useContext(OfficeManagementContext);
  if (!context)
    throw new Error('OfficeManagementContext must be used within OfficeManagementProvider');
  return context;
};
export default useOfficeManagementContext;
