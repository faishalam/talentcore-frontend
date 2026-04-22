'use client';
import { createContext, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useInquiriesCreate from '@/services/inquiries/useInquiriesCreate';
import { contactFormSchema, TContactForm } from './validator';

const useContactPublic = () => {
  const form = useForm<TContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const { mutate: mutateCreateInquiry, isPending: isLoadingCreateInquiry } = useInquiriesCreate({
    onSuccess: () => {
      toast.success('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.');
      form.reset();
    },
    onError: (error) => {
      toast.error((error?.message as string) ?? 'Terjadi kesalahan, coba lagi.');
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    mutateCreateInquiry(data);
  });

  return {
    form,
    isLoadingCreateInquiry,
    onSubmit,
  };
};

const ContactPublicContext = createContext<ReturnType<typeof useContactPublic> | undefined>(
  undefined,
);

export const ContactPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useContactPublic();
  return <ContactPublicContext.Provider value={value}>{children}</ContactPublicContext.Provider>;
};

export const useContactPublicContext = () => {
  const context = useContext(ContactPublicContext);
  if (context === undefined)
    throw new Error('ContactPublicContext must be used within ContactPublicProvider');
  return context;
};

export default useContactPublicContext;
