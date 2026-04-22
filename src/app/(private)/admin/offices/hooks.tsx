'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useOfficeList from '@/services/offices/useOfficeList';
import useOfficeDelete from '@/services/offices/useOfficeDelete';
import useOfficeStatistics from '@/services/offices/useOfficeStatistics';
import { TOfficeList } from '@/services/offices/types';
import { Edit, Trash2, Eye, Building2, Zap } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useOfficeManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();
  const { setOfficeMode } = useGlobalContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataOfficeList, isPending: isLoadingOfficeList } = useOfficeList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { data: dataOfficeStatistics, isPending: isLoadingOfficeStatistics } =
    useOfficeStatistics();

  const { mutate: mutateOfficeDelete, isPending: isLoadingOfficeDelete } = useOfficeDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useOfficeList'] });
      queryClient.invalidateQueries({ queryKey: ['useOfficeStatistics'] });
      toast.success('Office deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const officeColumnDefs = useMemo<TColumn<TOfficeList>[]>(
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
        header: 'Office Name',
        render: (row) => (
          <div className="flex items-center gap-2">
            <Building2 size={14} className="text-ignite-primary flex-shrink-0" />
            <span className="text-white font-bold">{row.name}</span>
            {row.is_head_office && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-ignite-primary/10 border border-ignite-primary/30 text-ignite-primary text-[9px] font-black uppercase tracking-widest">
                <Zap size={8} fill="currentColor" /> HQ
              </span>
            )}
          </div>
        ),
      },
      {
        key: 'city',
        header: 'Kota',
        width: '140px',
        render: (row) => <span className="text-slate-300 text-xs">{row.city}</span>,
      },
      {
        key: 'address',
        header: 'Alamat',
        render: (row) => (
          <span className="text-slate-400 text-xs line-clamp-2 max-w-xs">
            {row.address ?? '-'}
          </span>
        ),
      },
      {
        key: 'order',
        header: 'Urutan',
        width: '80px',
        render: (row) => <span className="text-slate-300 text-xs">{row.order}</span>,
      },
      {
        key: 'is_active',
        header: 'Status',
        width: '120px',
        render: (row) => (
          <span
            className={`inline-flex items-center px-2 py-1 text-[10px] font-black uppercase tracking-widest border ${
              row.is_active
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                : row.is_future_plan
                  ? 'border-ignite-accent/30 bg-ignite-accent/10 text-ignite-accent'
                  : 'border-slate-600/40 bg-slate-700/20 text-slate-400'
            }`}
          >
            {row.is_active ? 'Active' : row.is_future_plan ? 'Future' : 'Inactive'}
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
              onClick={() => {
                setOfficeMode('view');
                router.push(`/admin/offices/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setOfficeMode('update');
                router.push(`/admin/offices/${row.id}`);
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
                  title: 'Delete Office',
                  message: `Are you sure you want to delete office "${row.name}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateOfficeDelete(row.id),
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
    [router, mutateOfficeDelete, page, limit, setOfficeMode, modalWarningInfo],
  );

  return {
    dataOfficeList,
    isLoadingOfficeList,
    dataOfficeStatistics,
    isLoadingOfficeStatistics,
    mutateOfficeDelete,
    isLoadingOfficeDelete,
    officeColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setOfficeMode,
    modalWarningInfo,
  };
};

const OfficeManagementContext = createContext<ReturnType<typeof useOfficeManagement> | undefined>(
  undefined,
);
export const OfficeManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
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
