'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useInquiryList from '@/services/inquiries/useInquiryList';
import useDeleteInquiry from '@/services/inquiries/useDeleteInquiry';
import { TInquiryList } from '@/services/inquiries/types';
import { ColDef } from '@ag-grid-community/core';

const useInquiryManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataInquiryList, isPending: isLoadingInquiryList } = useInquiryList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteInquiry, isPending: isLoadingDeleteInquiry } = useDeleteInquiry({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useInquiryList'] });
      toast.success('Inquiry berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const inquiryColumnDefs = useMemo<ColDef<TInquiryList>[]>(() => [], []);

  return {
    dataInquiryList,
    isLoadingInquiryList,
    mutateDeleteInquiry,
    isLoadingDeleteInquiry,
    inquiryColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const InquiryManagementContext = createContext<ReturnType<typeof useInquiryManagement> | undefined>(
  undefined,
);
export const InquiryManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useInquiryManagement();
  return (
    <InquiryManagementContext.Provider value={value}>{children}</InquiryManagementContext.Provider>
  );
};
export const useInquiryManagementContext = () => {
  const context = useContext(InquiryManagementContext);
  if (!context)
    throw new Error('InquiryManagementContext must be used within InquiryManagementProvider');
  return context;
};
export default useInquiryManagementContext;
