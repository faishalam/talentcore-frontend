'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useUserById from '@/services/users/useUserById';
import useUserCreate from '@/services/users/useUserCreate';
import useUserUpdate from '@/services/users/useUserUpdate';
import {
  userCreateFormSchema,
  userUpdateFormSchema,
  TUserCreateForm,
  TUserUpdateForm,
} from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

type TUserForm = TUserCreateForm | TUserUpdateForm;

const useUserDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams() as { id: string };
  const { userFormMode: mode } = useGlobalContext();
  const isCreate = mode === 'create';
  const isUpdate = mode === 'update';
  const isView = mode === 'view';
  const modalWarningInfo = useModalWarningInfo();

  const {
    handleSubmit: handleSubmitUserForm,
    setValue: setValueUserForm,
    watch: watchUserForm,
    control: controlUserForm,
    reset: resetUserForm,
    formState: { errors: errorsUserForm },
  } = useForm<TUserForm>({
    resolver: zodResolver(isCreate ? userCreateFormSchema : userUpdateFormSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      role: 'editor',
    },
  });

  const PERSIST_KEY = 'create-user-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchUserForm,
    setValue: setValueUserForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    exclude: ['password'],
  });

  const { data: dataUserById, isPending: isLoadingUserById } = useUserById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateCreateUser, isPending: isLoadingCreateUser } = useUserCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useUserList'] });
      queryClient.invalidateQueries({ queryKey: ['useUserStatistics'] });
      toast.success('User created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/users');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateUser, isPending: isLoadingUpdateUser } = useUserUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useUserList'] });
      queryClient.invalidateQueries({ queryKey: ['useUserStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useUserById', id] });
      toast.success('User updated successfully');
      router.push('/admin/users');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const onSubmitUserForm = (data: TUserForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create User' : 'Update User',
      message: isCreate
        ? 'Are you sure you want to create user ini?'
        : 'Are you sure you want to update user ini?',
      onConfirm: () => {
        if (isCreate) {
          mutateCreateUser(data as TUserCreateForm);
        } else if (isUpdate && id) {
          const payload: Partial<TUserUpdateForm> = { ...(data as TUserUpdateForm) };
          if (!payload.password) delete payload.password;
          mutateUpdateUser({ id, payload });
        }
      },
    });
  };

  useEffect(() => {
    if (dataUserById && (isUpdate || isView)) {
      resetUserForm({
        username: dataUserById.username ?? '',
        email: dataUserById.email ?? '',
        password: '',
        role: (dataUserById.role as 'admin' | 'editor') ?? 'editor',
      });
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
  }, [dataUserById, isUpdate, isView, resetUserForm]);

  return {
    id,
    isCreate,
    isUpdate,
    isView,
    dataUserById,
    isLoadingUserById,
    isLoadingCreateUser,
    isLoadingUpdateUser,
    onSubmitUserForm,
    router,
    mode,
    modalWarningInfo,
    handleSubmitUserForm,
    setValueUserForm,
    controlUserForm,
    errorsUserForm,
    watchUserForm,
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
