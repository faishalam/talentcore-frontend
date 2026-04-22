'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useNewsList from '@/services/news/useNewsList';
import useNewsDelete from '@/services/news/useNewsDelete';
import { TNewSList } from '@/services/news/types';
import { Edit, Trash2, Eye, ExternalLink } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useNewsStatistics from '@/services/news/useNewsStatistics';

const useNewsManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();
  const { setNewsMode } = useGlobalContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [filter, setFilter] = useState<{ type: string | undefined }>({ type: undefined });

  const { data: dataNewsList, isPending: isLoadingNewsList } = useNewsList({
    params: { page, limit, search: debouncedSearch, type: filter.type },
    enabled: true,
  });

  const { mutate: mutateNewsDelete, isPending: isLoadingNewsDelete } = useNewsDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useNewsList'] });
      toast.success('News deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const { data: dataNewsStatistics, isPending: isLoadingNewsStatistics } = useNewsStatistics();

  const newsColumnDefs = useMemo<TColumn<TNewSList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'thumbnail_url',
        header: 'Thumbnail',
        width: '80px',
        render: (row) =>
          row.thumbnail_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={row.thumbnail_url} alt="" className="w-10 h-7 object-cover clip-corner" />
          ) : (
            <div className="w-10 h-7 bg-ignite-700 clip-corner" />
          ),
      },
      {
        key: 'title',
        header: 'Title',
        render: (row) => <span className="text-white font-bold line-clamp-1">{row.title}</span>,
      },
      {
        key: 'type',
        header: 'Type',
        width: '100px',
        render: (row) => {
          const color =
            row.type === 'program'
              ? 'bg-ignite-secondary/10 text-ignite-secondary border-ignite-secondary/20'
              : 'bg-ignite-primary/10 text-ignite-primary border-ignite-primary/20';
          return (
            <span
              className={`inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-wider border ${color}`}
            >
              {row.type}
            </span>
          );
        },
      },
      {
        key: 'description',
        header: 'Description',
        render: (row) => (
          <span className="text-slate-400 text-xs line-clamp-1">{row.description || '-'}</span>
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
        width: '140px',
        render: (row) => (
          <div className="flex items-center gap-1">
            <IconButton
              size="small"
              color="success"
              onClick={() => window.open(`/news/${row.id}`, '_blank')}
              title="View on public site"
            >
              <ExternalLink size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="info"
              onClick={() => {
                setNewsMode('view');
                router.push(`/admin/news/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setNewsMode('update');
                router.push(`/admin/news/${row.id}`);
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
                  title: 'Delete News',
                  message: `Are you sure you want to delete "${row.title}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateNewsDelete(row.id),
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
    [router, mutateNewsDelete, page, limit, setNewsMode, modalWarningInfo],
  );

  return {
    dataNewsList,
    isLoadingNewsList,
    mutateNewsDelete,
    isLoadingNewsDelete,
    newsColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setNewsMode,
    modalWarningInfo,
    dataNewsStatistics,
    isLoadingNewsStatistics,
    filter,
    setFilter,
  };
};

const NewsManagementContext = createContext<ReturnType<typeof useNewsManagement> | undefined>(
  undefined,
);
export const NewsManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useNewsManagement();
  return <NewsManagementContext.Provider value={value}>{children}</NewsManagementContext.Provider>;
};
export const useNewsManagementContext = () => {
  const context = useContext(NewsManagementContext);
  if (!context) throw new Error('NewsManagementContext must be used within NewsManagementProvider');
  return context;
};
export default useNewsManagementContext;
