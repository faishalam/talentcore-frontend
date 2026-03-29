'use client';

import { createContext, useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import useProfile from '@/services/auth/useProfile';

import { TNotification } from '@/services/notification/types';

const changePasswordSchema = z
  .object({
    current_password: z.string().min(1, 'Kata sandi saat ini harus diisi'),
    new_password: z.string().min(6, 'Kata sandi baru minimal 6 karakter'),
    confirm_password: z.string().min(6, 'Konfirmasi kata sandi minimal 6 karakter'),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: 'Kata sandi tidak cocok',
    path: ['confirm_password'],
  });

type TChangePasswordForm = z.infer<typeof changePasswordSchema>;

const useGlobal = () => {
  const [openModalProfile, setOpenModalProfile] = useState(false);
  const [openModalChangePassword, setOpenModalChangePassword] = useState(false);
  const [openModalUpdateProfile, setOpenModalUpdateProfile] = useState(false);
  const [contractMode, setContractMode] = useState('');
  const [merchantMode, setMerchantMode] = useState('');
  const [userMode, setUserMode] = useState('');
  const [isLoadingChangePassword, setIsLoadingChangePassword] = useState(false);

  const { data: dataProfile, isPending: isLoadingDataProfile } = useProfile();

  const {
    control: controlChangePassword,
    handleSubmit: handleSubmitChangePassword,
    formState: { errors: errorsChangePassword },
    reset: resetChangePassword,
  } = useForm<TChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      current_password: '',
      new_password: '',
      confirm_password: '',
    },
  });

  const onSubmitChangePassword = async (data: TChangePasswordForm) => {
    setIsLoadingChangePassword(true);
    try {
      // TODO: integrate with change password API
      console.log('Change password:', data);
      toast.success('Kata sandi berhasil diubah');
      setOpenModalChangePassword(false);
      resetChangePassword();
    } catch {
      toast.error('Gagal mengubah kata sandi');
    } finally {
      setIsLoadingChangePassword(false);
    }
  };

  const onInvalidChangePassord = () => {
    toast.error('Form tidak valid');
  };

  // Notification stubs — will be connected once notification service is available
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const mutateReadNotification = (_payload: { user_id: string; notification_ids: string[] }) => {};
  const dataNotificationList = null as {
    pages: { data: { notifications: TNotification[]; unread_count: number } }[];
  } | null;
  const fetchNextPageNotification = () => {};
  const hasNextPageNotification = false;
  const isFetchingNextPageNotification = false;
  const isLoadingDataNotificationList = false;
  const isErrorNotificationList = false;

  return {
    dataProfile,
    isLoadingDataProfile,
    openModalProfile,
    setOpenModalProfile,
    openModalChangePassword,
    setOpenModalChangePassword,
    openModalUpdateProfile,
    setOpenModalUpdateProfile,
    contractMode,
    setContractMode,
    merchantMode,
    setMerchantMode,
    userMode,
    setUserMode,
    controlChangePassword,
    handleSubmitChangePassword,
    errorsChangePassword,
    onSubmitChangePassword,
    onInvalidChangePassord,
    isLoadingChangePassword,
    mutateReadNotification,
    dataNotificationList,
    fetchNextPageNotification,
    hasNextPageNotification,
    isFetchingNextPageNotification,
    isLoadingDataNotificationList,
    isErrorNotificationList,
  };
};

const GlobalContext = createContext<ReturnType<typeof useGlobal> | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGlobal();
  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error('GlobalContext must be used within GlobalProvider');
  }
  return context;
};

export default useGlobalContext;
