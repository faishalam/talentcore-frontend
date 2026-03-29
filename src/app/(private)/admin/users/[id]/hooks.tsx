'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useUserById from '@/services/users/useUserById';
import useCreateUser from '@/services/users/useCreateUser';
import useUpdateUser from '@/services/users/useUpdateUser';
import { userFormSchema, TUserForm } from './validator';

const useUserDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TUserForm>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {},
  });
  const { data: dataUserById, isPending: isLoadingUserById } = useUserById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateUser, isPending: isLoadingCreateUser } = useCreateUser({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useUserList'] });
      toast.success('User berhasil dibuat');
      router.push('/admin/users');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateUser, isPending: isLoadingUpdateUser } = useUpdateUser({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useUserList'] });
      queryClient.invalidateQueries({ queryKey: ['useUserById', id] });
      toast.success('User berhasil diperbarui');
      router.push('/admin/users');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TUserForm) => {
    if (isEdit) mutateUpdateUser({ id, payload: data });
    else mutateCreateUser(data);
  };
  return {
    id,
    isEdit,
    form,
    dataUserById,
    isLoadingUserById,
    isLoadingCreateUser,
    isLoadingUpdateUser,
    onSubmit,
    router,
  };
};

const UserDetailContext = createContext<ReturnType<typeof useUserDetail> | undefined>(undefined);
export const UserDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useUserDetail();
  return <UserDetailContext.Provider value={value}>{children}</UserDetailContext.Provider>;
};
export const useUserDetailContext = () => {
  const context = useContext(UserDetailContext);
  if (!context) throw new Error('UserDetailContext must be used within UserDetailProvider');
  return context;
};
export default useUserDetailContext;
