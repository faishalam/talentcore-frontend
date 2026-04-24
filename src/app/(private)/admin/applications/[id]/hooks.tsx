'use client';

import { createContext, useContext, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useApplicationById from '@/services/applications/useApplicationById';
import useApplicationDelete from '@/services/applications/useApplicationDelete';
import useApplicationUpdate from '@/services/applications/useApplicationUpdate';

const useApplicationDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const id = params?.id as string;
  const autoMarkRef = useRef(false);

  const { data: dataApplicationById, isPending: isLoadingDataApplicationById } = useApplicationById(
    {
      params: { id },
    },
  );

  const { mutate: mutateDeleteApplication, isPending: isLoadingDeleteApplication } =
    useApplicationDelete({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useApplicationList'] });
        queryClient.invalidateQueries({ queryKey: ['useApplicationStatistics'] });
        queryClient.invalidateQueries({ queryKey: ['useApplicationById', id] });
        toast.success('Application deleted successfully');
        router.push('/admin/applications');
      },
      onError: (error) => {
        toast.error(error?.message as string);
      },
    });

  const { mutate: mutateMarkAsRead, isPending: isLoadingMarkAsRead } = useApplicationUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useApplicationList'] });
      queryClient.invalidateQueries({ queryKey: ['useApplicationStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useApplicationById', id] });
    },
    onError: (error) => {
      toast.error(error?.message as string);
    },
  });

  useEffect(() => {
    if (
      !autoMarkRef.current &&
      dataApplicationById &&
      dataApplicationById.is_read === false &&
      id
    ) {
      autoMarkRef.current = true;
      mutateMarkAsRead(id);
    }
  }, [dataApplicationById, id, mutateMarkAsRead]);

  const onDelete = () => {
    if (!id) return;
    modalWarningInfo.open({
      title: 'Delete Application',
      message: `Are you sure you want to delete aplikasi dari "${dataApplicationById?.fullname ?? ''}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      onConfirm: () => mutateDeleteApplication(id),
    });
  };

  return {
    id,
    dataApplicationById,
    isLoadingDataApplicationById,
    onDelete,
    isLoadingDeleteApplication,
    isLoadingMarkAsRead,
    router,
  };
};

const ApplicationDetailContext = createContext<ReturnType<typeof useApplicationDetail> | undefined>(
  undefined,
);

export const ApplicationDetailProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useApplicationDetail();
  return (
    <ApplicationDetailContext.Provider value={value}>{children}</ApplicationDetailContext.Provider>
  );
};

export const useApplicationDetailContext = () => {
  const context = useContext(ApplicationDetailContext);
  if (context === undefined) {
    throw new Error('ApplicationDetailContext must be used within ApplicationDetailProvider');
  }
  return context;
};

export default useApplicationDetailContext;
