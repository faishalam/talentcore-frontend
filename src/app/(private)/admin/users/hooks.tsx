'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useUserList from '@/services/users/useUserList';
import useUserDelete from '@/services/users/useUserDelete';
import useUserStatistics from '@/services/users/useUserStatistics';
import { TUserList } from '@/services/users/types';
import { Edit, Trash2, Eye, Shield } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useUserManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();
  const { setUserMode } = useGlobalContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataUserList, isPending: isLoadingUserList } = useUserList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { data: dataUserStatistics, isPending: isLoadingUserStatistics } = useUserStatistics();

  const { mutate: mutateUserDelete, isPending: isLoadingUserDelete } = useUserDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useUserList'] });
      queryClient.invalidateQueries({ queryKey: ['useUserStatistics'] });
      toast.success('User deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const userColumnDefs = useMemo<TColumn<TUserList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'username',
        header: 'Username',
        render: (row) => <span className="text-white font-bold">{row.username}</span>,
      },
      {
        key: 'email',
        header: 'Email',
        render: (row) => <span className="text-slate-300 text-xs">{row.email}</span>,
      },
      {
        key: 'role',
        header: 'Role',
        width: '140px',
        render: (row) => (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-ignite-primary/10 border border-ignite-primary/30 text-ignite-primary text-[10px] font-black uppercase tracking-widest">
            <Shield size={10} />
            {row.role}
          </span>
        ),
      },
      {
        key: 'created_at',
        header: 'Dibuat',
        width: '140px',
        render: (row) => (
          <span className="text-slate-400 text-xs">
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
              onClick={() => {
                setUserMode('view');
                router.push(`/admin/users/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setUserMode('update');
                router.push(`/admin/users/${row.id}`);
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
                  title: 'Delete User',
                  message: `Are you sure you want to delete user "${row.username}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateUserDelete(row.id),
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
    [router, mutateUserDelete, page, limit, setUserMode, modalWarningInfo],
  );

  return {
    dataUserList,
    isLoadingUserList,
    dataUserStatistics,
    isLoadingUserStatistics,
    mutateUserDelete,
    isLoadingUserDelete,
    userColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setUserMode,
    modalWarningInfo,
  };
};

const UserManagementContext = createContext<ReturnType<typeof useUserManagement> | undefined>(
  undefined,
);
export const UserManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useUserManagement();
  return (
    <UserManagementContext.Provider value={value}>{children}</UserManagementContext.Provider>
  );
};
export const useUserManagementContext = () => {
  const context = useContext(UserManagementContext);
  if (!context)
    throw new Error('UserManagementContext must be used within UserManagementProvider');
  return context;
};
export default useUserManagementContext;
