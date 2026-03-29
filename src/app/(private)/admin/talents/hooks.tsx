'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useTalentList from '@/services/talents/useTalentList';
import useDeleteTalent from '@/services/talents/useDeleteTalent';
import { TTalentList } from '@/services/talents/types';
import { ColDef } from '@ag-grid-community/core';

const useTalentManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataTalentList, isPending: isLoadingTalentList } = useTalentList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteTalent, isPending: isLoadingDeleteTalent } = useDeleteTalent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      toast.success('Talent berhasil dihapus');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const talentColumnDefs = useMemo<ColDef<TTalentList>[]>(() => [], []);

  return {
    dataTalentList,
    isLoadingTalentList,
    mutateDeleteTalent,
    isLoadingDeleteTalent,
    talentColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const TalentManagementContext = createContext<ReturnType<typeof useTalentManagement> | undefined>(
  undefined,
);

export const TalentManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTalentManagement();
  return (
    <TalentManagementContext.Provider value={value}>{children}</TalentManagementContext.Provider>
  );
};

export const useTalentManagementContext = () => {
  const context = useContext(TalentManagementContext);
  if (context === undefined) {
    throw new Error('TalentManagementContext must be used within TalentManagementProvider');
  }
  return context;
};

export default useTalentManagementContext;
