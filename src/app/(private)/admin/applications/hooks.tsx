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
import useApplicationList from '@/services/applications/useApplicationList';
import useApplicationDelete from '@/services/applications/useApplicationDelete';
import useApplicationUpdate from '@/services/applications/useApplicationUpdate';
import { TApplicationList } from '@/services/applications/types';
import useApplicationStatistics from '@/services/applications/useApplicationStatistics';

const useApplicationManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'' | 'talent' | 'staff'>('');
  const [readFilter, setReadFilter] = useState<'' | 'read' | 'unread'>('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataApplicationStatistics, isPending: isLoadingDataApplicationStatistics } =
    useApplicationStatistics();

  const { data: dataApplicationList, isPending: isLoadingDataApplicationList } = useApplicationList(
    {
      params: {
        page,
        limit,
        search: debouncedSearch,
        type: typeFilter || undefined,
        is_read: readFilter === '' ? undefined : readFilter === 'read',
      },
    },
  );

  const { mutate: mutateDeleteApplication, isPending: isLoadingDeleteApplication } =
    useApplicationDelete({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useApplicationList'] });
        queryClient.invalidateQueries({ queryKey: ['useApplicationStatistics'] });
        toast.success('Application deleted successfully');
      },
      onError: (error) => {
        toast.error(error?.message as string);
      },
    });

  const { mutate: mutateMarkAsRead, isPending: isLoadingMarkAsRead } = useApplicationUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useApplicationList'] });
      queryClient.invalidateQueries({ queryKey: ['useApplicationStatistics'] });
      toast.success('Application marked as read');
    },
    onError: (error) => {
      toast.error(error?.message as string);
    },
  });

  const onTypeFilterChange = (value: '' | 'talent' | 'staff') => {
    setTypeFilter(value);
    setPage(1);
  };

  const onReadFilterChange = (value: '' | 'read' | 'unread') => {
    setReadFilter(value);
    setPage(1);
  };

  const applicationColumns = useMemo<TColumn<TApplicationList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'fullname',
        header: 'Nama',
        render: (row) => <span className="text-white font-bold">{row.fullname}</span>,
      },
      {
        key: 'type',
        header: 'Type',
        width: '100px',
        render: (row) => (
          <span
            className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${
              row.type === 'talent'
                ? 'bg-ignite-primary/10 text-ignite-primary border border-ignite-primary/20'
                : 'bg-ignite-secondary/10 text-ignite-secondary border border-ignite-secondary/20'
            }`}
          >
            {row.type}
          </span>
        ),
      },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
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
        header: 'Dibuat Pada',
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
              onClick={() => router.push(`/admin/applications/${row.id}`)}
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
                  title: 'Delete Application',
                  message: `Are you sure you want to delete aplikasi dari "${row.fullname}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateDeleteApplication(row.id),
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
      mutateDeleteApplication,
      mutateMarkAsRead,
      isLoadingMarkAsRead,
      modalWarningInfo,
      page,
      limit,
    ],
  );

  return {
    dataApplicationStatistics,
    isLoadingDataApplicationStatistics,
    dataApplicationList,
    isLoadingDataApplicationList,
    mutateDeleteApplication,
    isLoadingDeleteApplication,
    mutateMarkAsRead,
    isLoadingMarkAsRead,
    applicationColumns,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    typeFilter,
    onTypeFilterChange,
    readFilter,
    onReadFilterChange,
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
  if (context === undefined) {
    throw new Error(
      'ApplicationManagementContext must be used within ApplicationManagementProvider',
    );
  }
  return context;
};

export default useApplicationManagementContext;
