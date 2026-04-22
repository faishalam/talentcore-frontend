'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useFaqList from '@/services/faq/useFaqList';
import useFaqDelete from '@/services/faq/useFaqDelete';
import useFaqStatistics from '@/services/faq/useFaqStatistics';
import { TFaqList } from '@/services/faq/types';
import { Edit, Trash2, Eye } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import FaqShowToggle from './components/faqShowToggle';

const useFaqManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();
  const { setFaqMode } = useGlobalContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataFaqList, isPending: isLoadingFaqList } = useFaqList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { data: dataFaqStatistics, isPending: isLoadingFaqStatistics } = useFaqStatistics();

  const { mutate: mutateFaqDelete, isPending: isLoadingFaqDelete } = useFaqDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      queryClient.invalidateQueries({ queryKey: ['useFaqStatistics'] });
      toast.success('FAQ deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const faqColumnDefs = useMemo<TColumn<TFaqList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'question',
        header: 'Question',
        render: (row) => <span className="text-white font-bold line-clamp-2">{row.question}</span>,
      },
      {
        key: 'answer',
        header: 'Jawaban',
        render: (row) => <span className="text-slate-300 text-xs line-clamp-2">{row.answer}</span>,
      },
      {
        key: 'is_show',
        header: 'Status Tampil',
        width: '140px',
        render: (row) => <FaqShowToggle id={row.id} value={row.is_show} question={row.question} />,
      },
      {
        key: 'actions',
        header: 'Actions',
        pinned: 'right',
        width: '120px',
        render: (row) => (
          <div className="flex items-center gap-1">
            <IconButton
              size="small"
              color="info"
              onClick={() => {
                setFaqMode('view');
                router.push(`/admin/faqs/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setFaqMode('update');
                router.push(`/admin/faqs/${row.id}`);
              }}
              title="Edit"
            >
              <Edit size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={() => {
                modalWarningInfo.open({
                  title: 'Delete FAQ',
                  message: `Are you sure you want to delete FAQ "${row.question}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateFaqDelete(row.id),
                });
              }}
              title="Delete"
            >
              <Trash2 size={14} />
            </IconButton>
          </div>
        ),
      },
    ],
    [router, mutateFaqDelete, page, limit, setFaqMode, modalWarningInfo],
  );

  return {
    dataFaqList,
    isLoadingFaqList,
    mutateFaqDelete,
    isLoadingFaqDelete,
    faqColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setFaqMode,
    modalWarningInfo,
    dataFaqStatistics,
    isLoadingFaqStatistics,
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
