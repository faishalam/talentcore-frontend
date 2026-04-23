'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useSponsorList from '@/services/sponsor/useSponsorList';
import useSponsorDelete from '@/services/sponsor/useSponsorDelete';
import useSponsorStatistics from '@/services/sponsor/useSponsorStatistics';
import { TSponsorList } from '@/services/sponsor/types';
import { Edit, Trash2, Eye } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useSponsorManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();
  const { setSponsorMode } = useGlobalContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataSponsorList, isPending: isLoadingSponsorList } = useSponsorList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateSponsorDelete, isPending: isLoadingSponsorDelete } = useSponsorDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useSponsorList'] });
      queryClient.invalidateQueries({ queryKey: ['useSponsorStatistics'] });
      toast.success('Sponsor deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const { data: dataSponsorStatistics, isPending: isLoadingSponsorStatistics } =
    useSponsorStatistics();

  const sponsorColumnDefs = useMemo<TColumn<TSponsorList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'logo_url',
        header: 'Logo',
        width: '80px',
        render: (row) =>
          row.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={row.logo_url}
              alt=""
              className="w-10 h-10 object-contain clip-corner bg-ignite-900/50 border border-ignite-700 p-0.5"
            />
          ) : (
            <div className="w-10 h-10 bg-ignite-700 clip-corner" />
          ),
      },
      {
        key: 'name',
        header: 'Nama',
        render: (row) => <span className="text-white font-bold line-clamp-1">{row.name}</span>,
      },
      {
        key: 'website_url',
        header: 'Website',
        render: (row) =>
          row.website_url ? (
            <a
              href={row.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ignite-primary text-xs hover:underline line-clamp-1"
            >
              {row.website_url}
            </a>
          ) : (
            <span className="text-slate-500 text-xs">-</span>
          ),
      },
      {
        key: 'created_at',
        header: 'Created',
        width: '120px',
        render: (row) => (
          <span>{row.created_at ? new Date(row.created_at).toLocaleDateString('id-ID') : '-'}</span>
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
                setSponsorMode('view');
                router.push(`/admin/sponsors/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setSponsorMode('update');
                router.push(`/admin/sponsors/${row.id}`);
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
                  title: 'Delete Sponsor',
                  message: `Are you sure you want to delete "${row.name}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateSponsorDelete(row.id),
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
    [router, mutateSponsorDelete, page, limit, setSponsorMode, modalWarningInfo],
  );

  return {
    dataSponsorList,
    isLoadingSponsorList,
    mutateSponsorDelete,
    isLoadingSponsorDelete,
    sponsorColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setSponsorMode,
    modalWarningInfo,
    dataSponsorStatistics,
    isLoadingSponsorStatistics,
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
