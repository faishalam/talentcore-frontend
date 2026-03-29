'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useSponsorList from '@/services/sponsors/useSponsorList';
import useDeleteSponsor from '@/services/sponsors/useDeleteSponsor';
import { TSponsorList } from '@/services/sponsors/types';
import { ColDef } from '@ag-grid-community/core';

const useSponsorManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataSponsorList, isPending: isLoadingSponsorList } = useSponsorList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteSponsor, isPending: isLoadingDeleteSponsor } = useDeleteSponsor({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useSponsorList'] });
      toast.success('Sponsor berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const sponsorColumnDefs = useMemo<ColDef<TSponsorList>[]>(() => [], []);

  return {
    dataSponsorList,
    isLoadingSponsorList,
    mutateDeleteSponsor,
    isLoadingDeleteSponsor,
    sponsorColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const SponsorManagementContext = createContext<ReturnType<typeof useSponsorManagement> | undefined>(
  undefined,
);
export const SponsorManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useSponsorManagement();
  return (
    <SponsorManagementContext.Provider value={value}>{children}</SponsorManagementContext.Provider>
  );
};
export const useSponsorManagementContext = () => {
  const context = useContext(SponsorManagementContext);
  if (!context)
    throw new Error('SponsorManagementContext must be used within SponsorManagementProvider');
  return context;
};
export default useSponsorManagementContext;
