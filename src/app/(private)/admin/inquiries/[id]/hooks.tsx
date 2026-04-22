'use client';

import { createContext, useContext, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useInquiriesById from '@/services/inquiries/useInquiriesById';
import useInquiriesDelete from '@/services/inquiries/useInquiriesDelete';
import useInquiriesUpdate from '@/services/inquiries/useInquiriesUpdate';

const useInquiryDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const id = params?.id as string;
  const autoMarkRef = useRef(false);

  const { data: dataInquiriesById, isPending: isLoadingDataInquiriesById } = useInquiriesById({
    params: { id },
  });

  const { mutate: mutateDeleteInquiry, isPending: isLoadingDeleteInquiry } = useInquiriesDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useInquiriesList'] });
      queryClient.invalidateQueries({ queryKey: ['useInquiriesStatistics'] });
      toast.success('Message deleted successfully');
      router.push('/admin/inquiries');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const { mutate: mutateMarkAsRead, isPending: isLoadingMarkAsRead } = useInquiriesUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useInquiriesList'] });
      queryClient.invalidateQueries({ queryKey: ['useInquiriesStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useInquiriesById', id] });
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  useEffect(() => {
    if (!autoMarkRef.current && dataInquiriesById && dataInquiriesById.is_read === false && id) {
      autoMarkRef.current = true;
      mutateMarkAsRead(id);
    }
  }, [dataInquiriesById, id, mutateMarkAsRead]);

  const onDelete = () => {
    if (!id) return;
    modalWarningInfo.open({
      title: 'Delete Message',
      message: `Are you sure you want to delete pesan dari "${dataInquiriesById?.name ?? ''}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      onConfirm: () => mutateDeleteInquiry(id),
    });
  };

  return {
    id,
    dataInquiriesById,
    isLoadingDataInquiriesById,
    onDelete,
    isLoadingDeleteInquiry,
    isLoadingMarkAsRead,
    router,
  };
};

const InquiryDetailContext = createContext<ReturnType<typeof useInquiryDetail> | undefined>(
  undefined,
);

export const InquiryDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useInquiryDetail();
  return <InquiryDetailContext.Provider value={value}>{children}</InquiryDetailContext.Provider>;
};

export const useInquiryDetailContext = () => {
  const context = useContext(InquiryDetailContext);
  if (context === undefined) {
    throw new Error('InquiryDetailContext must be used within InquiryDetailProvider');
  }
  return context;
};

export default useInquiryDetailContext;
