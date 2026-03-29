'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useUserList from '@/services/users/useUserList';
import useDeleteUser from '@/services/users/useDeleteUser';
import { TUserList } from '@/services/users/types';
import { ColDef } from '@ag-grid-community/core';

const useUserManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataUserList, isPending: isLoadingUserList } = useUserList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteUser, isPending: isLoadingDeleteUser } = useDeleteUser({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useUserList'] });
      toast.success('User berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const userColumnDefs = useMemo<ColDef<TUserList>[]>(() => [], []);

  return {
    dataUserList,
    isLoadingUserList,
    mutateDeleteUser,
    isLoadingDeleteUser,
    userColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const UserManagementContext = createContext<ReturnType<typeof useUserManagement> | undefined>(
  undefined,
);
export const UserManagementProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const value = useUserManagement();
  return <UserManagementContext.Provider value={value}>{children}</UserManagementContext.Provider>;
};
export const useUserManagementContext = () => {
  const context = useContext(UserManagementContext);
  if (!context) throw new Error('UserManagementContext must be used within UserManagementProvider');
  return context;
};
export default useUserManagementContext;
