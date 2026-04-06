'use client';
import { createContext, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { staffApplicationSchema, TStaffApplicationForm } from './validator';
import useCreateStaffApplication from '@/services/applications/useCreateStaffApplication';

const useStaffApplication = () => {
  const router = useRouter();

  const form = useForm<TStaffApplicationForm>({
    resolver: zodResolver(staffApplicationSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      position: '',
      resume_url: '',
      message: '',
    },
  });

  const { mutate: mutateCreateStaffApplication, isPending: isSubmitting } =
    useCreateStaffApplication({
      onSuccess: () => {
        toast.success('Lamaran berhasil dikirim! Kami akan menghubungi kamu segera.');
        form.reset();
        router.push('/career');
      },
      onError: (error) => {
        const err = error as { message?: string };
        toast.error(err?.message ?? 'Terjadi kesalahan, coba lagi.');
      },
    });

  const onSubmit = form.handleSubmit((data) => {
    mutateCreateStaffApplication(data);
  });

  return {
    form,
    isSubmitting,
    onSubmit,
  };
};

const StaffApplicationContext = createContext<ReturnType<typeof useStaffApplication> | undefined>(
  undefined,
);

export const StaffApplicationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useStaffApplication();
  return (
    <StaffApplicationContext.Provider value={value}>{children}</StaffApplicationContext.Provider>
  );
};

export const useStaffApplicationContext = () => {
  const context = useContext(StaffApplicationContext);
  if (context === undefined) {
    throw new Error('StaffApplicationContext must be used within StaffApplicationProvider');
  }
  return context;
};

export default useStaffApplicationContext;
