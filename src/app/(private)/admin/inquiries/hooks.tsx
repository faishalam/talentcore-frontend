'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, Trash2, Check } from 'lucide-react';
import { IconButton } from '@mui/material';
import { useDebounce } from '@/utils/useDebounce';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import { TColumn } from '@/components/molecules/datatable';
import useInquiriesList from '@/services/inquiries/useInquiriesList';
import useInquiriesDelete from '@/services/inquiries/useInquiriesDelete';
import useInquiriesUpdate from '@/services/inquiries/useInquiriesUpdate';
import useInquiriesStatistics from '@/services/inquiries/useInquiriesStatistics';
import { TInquiriesList } from '@/services/inquiries/types';

const useInquiryManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const [readFilter, setReadFilter] = useState<'' | 'read' | 'unread'>('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataInquiriesStatistics, isPending: isLoadingDataInquiriesStatistics } =
    useInquiriesStatistics();

  const { data: dataInquiriesList, isPending: isLoadingDataInquiriesList } = useInquiriesList({
    params: {
      page,
      limit,
      search: debouncedSearch,
      is_read: readFilter === '' ? undefined : readFilter === 'read',
    },
  });

  const { mutate: mutateDeleteInquiry, isPending: isLoadingDeleteInquiry } = useInquiriesDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useInquiriesList'] });
      queryClient.invalidateQueries({ queryKey: ['useInquiriesStatistics'] });
      toast.success('Message deleted successfully');
    },
    onError: (error) => {
      toast.error(error?.message as string);
    },
  });

  const { mutate: mutateMarkAsRead, isPending: isLoadingMarkAsRead } = useInquiriesUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useInquiriesList'] });
      queryClient.invalidateQueries({ queryKey: ['useInquiriesStatistics'] });
      toast.success('Message marked as read');
    },
    onError: (error) => {
      toast.error(error?.message as string);
    },
  });

  const onReadFilterChange = (value: '' | 'read' | 'unread') => {
    setReadFilter(value);
    setPage(1);
  };

  const inquiryColumns = useMemo<TColumn<TInquiriesList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'name',
        header: 'Nama',
        render: (row) => <span className="text-white font-bold">{row.name}</span>,
      },
      { key: 'email', header: 'Email' },
      {
        key: 'message',
        header: 'Message',
        render: (row) => (
          <span className="text-slate-300 line-clamp-2 max-w-xs">{row.message}</span>
        ),
      },
      {
        key: 'is_read',
        header: 'Status',
        width: '110px',
        render: (row) => (
          <span
            className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${
              row.is_read
                ? 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                : 'bg-ignite-primary/10 text-ignite-primary border border-ignite-primary/20'
            }`}
          >
            {row.is_read ? 'Read' : 'Unread'}
          </span>
        ),
      },
      {
        key: 'created_at',
        header: 'Tanggal',
        width: '130px',
        render: (row) => (
          <span className="text-slate-400">
            {row.created_at ? new Date(row.created_at).toLocaleDateString('id-ID') : '-'}
          </span>
        ),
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
              onClick={() => router.push(`/admin/inquiries/${row.id}`)}
              title="Detail"
            >
              <Eye size={14} />
            </IconButton>
            {!row.is_read && (
              <IconButton
                size="small"
                color="success"
                onClick={() => mutateMarkAsRead(row.id)}
                disabled={isLoadingMarkAsRead}
                title="Tandai dibaca"
              >
                <Check size={14} />
              </IconButton>
            )}
            <IconButton
              size="small"
              color="error"
              onClick={() => {
                modalWarningInfo.open({
                  title: 'Delete Message',
                  message: `Are you sure you want to delete pesan dari "${row.name}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateDeleteInquiry(row.id),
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
    [
      router,
      mutateDeleteInquiry,
      mutateMarkAsRead,
      isLoadingMarkAsRead,
      modalWarningInfo,
      page,
      limit,
    ],
  );

  return {
    dataInquiriesStatistics,
    isLoadingDataInquiriesStatistics,
    dataInquiriesList,
    isLoadingDataInquiriesList,
    mutateDeleteInquiry,
    isLoadingDeleteInquiry,
    mutateMarkAsRead,
    isLoadingMarkAsRead,
    inquiryColumns,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    readFilter,
    onReadFilterChange,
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
  if (context === undefined) {
    throw new Error('InquiryManagementContext must be used within InquiryManagementProvider');
  }
  return context;
};

export default useInquiryManagementContext;
