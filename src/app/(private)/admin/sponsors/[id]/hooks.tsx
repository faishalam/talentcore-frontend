'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useSponsorById from '@/services/sponsors/useSponsorById';
import useCreateSponsor from '@/services/sponsors/useCreateSponsor';
import useUpdateSponsor from '@/services/sponsors/useUpdateSponsor';
import { sponsorFormSchema, TSponsorForm } from './validator';

const useSponsorDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TSponsorForm>({
    resolver: zodResolver(sponsorFormSchema),
    defaultValues: {},
  });
  const { data: dataSponsorById, isPending: isLoadingSponsorById } = useSponsorById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateSponsor, isPending: isLoadingCreateSponsor } = useCreateSponsor({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useSponsorList'] });
      toast.success('Sponsor berhasil dibuat');
      router.push('/admin/sponsors');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateSponsor, isPending: isLoadingUpdateSponsor } = useUpdateSponsor({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useSponsorList'] });
      queryClient.invalidateQueries({ queryKey: ['useSponsorById', id] });
      toast.success('Sponsor berhasil diperbarui');
      router.push('/admin/sponsors');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TSponsorForm) => {
    if (isEdit) mutateUpdateSponsor({ id, payload: data });
    else mutateCreateSponsor(data);
  };
  return {
    id,
    isEdit,
    form,
    dataSponsorById,
    isLoadingSponsorById,
    isLoadingCreateSponsor,
    isLoadingUpdateSponsor,
    onSubmit,
    router,
  };
};

const SponsorDetailContext = createContext<ReturnType<typeof useSponsorDetail> | undefined>(
  undefined,
);
export const SponsorDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useSponsorDetail();
  return <SponsorDetailContext.Provider value={value}>{children}</SponsorDetailContext.Provider>;
};
export const useSponsorDetailContext = () => {
  const context = useContext(SponsorDetailContext);
  if (!context) throw new Error('SponsorDetailContext must be used within SponsorDetailProvider');
  return context;
};
export default useSponsorDetailContext;
