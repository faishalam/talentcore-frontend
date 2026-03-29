'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useProgramList from '@/services/programs/useProgramList';
import useDeleteProgram from '@/services/programs/useDeleteProgram';
import { TProgramList } from '@/services/programs/types';
import { ColDef } from '@ag-grid-community/core';

const useProgramManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataProgramList, isPending: isLoadingProgramList } = useProgramList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteProgram, isPending: isLoadingDeleteProgram } = useDeleteProgram({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProgramList'] });
      toast.success('Program berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const programColumnDefs = useMemo<ColDef<TProgramList>[]>(() => [], []);

  return {
    dataProgramList,
    isLoadingProgramList,
    mutateDeleteProgram,
    isLoadingDeleteProgram,
    programColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const ProgramManagementContext = createContext<ReturnType<typeof useProgramManagement> | undefined>(
  undefined,
);
export const ProgramManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useProgramManagement();
  return (
    <ProgramManagementContext.Provider value={value}>{children}</ProgramManagementContext.Provider>
  );
};
export const useProgramManagementContext = () => {
  const context = useContext(ProgramManagementContext);
  if (!context)
    throw new Error('ProgramManagementContext must be used within ProgramManagementProvider');
  return context;
};
export default useProgramManagementContext;
