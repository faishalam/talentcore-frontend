'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useFaqList from '@/services/faqs/useFaqList';
import useDeleteFaq from '@/services/faqs/useDeleteFaq';
import { TFaqList } from '@/services/faqs/types';
import { ColDef } from '@ag-grid-community/core';

const useFaqManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataFaqList, isPending: isLoadingFaqList } = useFaqList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteFaq, isPending: isLoadingDeleteFaq } = useDeleteFaq({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      toast.success('FAQ berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const faqColumnDefs = useMemo<ColDef<TFaqList>[]>(() => [], []);

  return {
    dataFaqList,
    isLoadingFaqList,
    mutateDeleteFaq,
    isLoadingDeleteFaq,
    faqColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const FaqManagementContext = createContext<ReturnType<typeof useFaqManagement> | undefined>(
  undefined,
);
export const FaqManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useFaqManagement();
  return <FaqManagementContext.Provider value={value}>{children}</FaqManagementContext.Provider>;
};
export const useFaqManagementContext = () => {
  const context = useContext(FaqManagementContext);
  if (!context) throw new Error('FaqManagementContext must be used within FaqManagementProvider');
  return context;
};
export default useFaqManagementContext;
