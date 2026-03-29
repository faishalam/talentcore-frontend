'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useNewsById from '@/services/news/useNewsById';
import useCreateNews from '@/services/news/useCreateNews';
import useUpdateNews from '@/services/news/useUpdateNews';
import { newsFormSchema, TNewsForm } from './validator';

const useNewsDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TNewsForm>({ resolver: zodResolver(newsFormSchema), defaultValues: {} });
  const { data: dataNewsById, isPending: isLoadingNewsById } = useNewsById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateNews, isPending: isLoadingCreateNews } = useCreateNews({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useNewsList'] });
      toast.success('News berhasil dibuat');
      router.push('/admin/news');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateNews, isPending: isLoadingUpdateNews } = useUpdateNews({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useNewsList'] });
      queryClient.invalidateQueries({ queryKey: ['useNewsById', id] });
      toast.success('News berhasil diperbarui');
      router.push('/admin/news');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TNewsForm) => {
    if (isEdit) mutateUpdateNews({ id, payload: data });
    else mutateCreateNews(data);
  };
  return {
    id,
    isEdit,
    form,
    dataNewsById,
    isLoadingNewsById,
    isLoadingCreateNews,
    isLoadingUpdateNews,
    onSubmit,
    router,
  };
};

const NewsDetailContext = createContext<ReturnType<typeof useNewsDetail> | undefined>(undefined);
export const NewsDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useNewsDetail();
  return <NewsDetailContext.Provider value={value}>{children}</NewsDetailContext.Provider>;
};
export const useNewsDetailContext = () => {
  const context = useContext(NewsDetailContext);
  if (!context) throw new Error('NewsDetailContext must be used within NewsDetailProvider');
  return context;
};
export default useNewsDetailContext;
