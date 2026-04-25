'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useNewsCreate from '@/services/news/useNewsCreate';
import useNewsUpdate from '@/services/news/useNewsUpdate';
import useNewsUpload from '@/services/news/useNewsUpload';
import { newsFormSchema, TNewsForm } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useNewsById from '@/services/news/useNewsById';

const useNewsDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams() as { id: string };
  const { newsFormMode: mode } = useGlobalContext();
  const isUpdate = mode === 'update';
  const isView = mode === 'view';
  const modalWarningInfo = useModalWarningInfo();

  const {
    handleSubmit: handleSubmitNewsForm,
    setValue: setValueNewsForm,
    watch: watchNewsForm,
    control: controlNewsForm,
    reset: resetNewsForm,
    formState: { errors: errorsNewsForm },
  } = useForm<TNewsForm>({
    resolver: zodResolver(newsFormSchema),
  });

  const PERSIST_KEY = 'create-news-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchNewsForm,
    setValue: setValueNewsForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataNewsById, isPending: isLoadingNewsById } = useNewsById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateCreateNews, isPending: isLoadingCreateNews } = useNewsCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useNewsList'] });
      toast.success('News created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/news');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateNews, isPending: isLoadingUpdateNews } = useNewsUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useNewsList'] });
      queryClient.invalidateQueries({ queryKey: ['useNewsById', id] });
      toast.success('News updated successfully');
      router.push('/admin/news');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUploadThumbnail, isPending: isLoadingUploadThumbnail } = useNewsUpload({
    onSuccess: (data) => {
      setValueNewsForm('thumbnail_url', data.preview_url);
      toast.success('Thumbnail uploaded');
    },
    onError: () => {
      toast.error('Failed to upload thumbnail');
    },
  });

  const onSubmitNewsForm = (data: TNewsForm) => {
    modalWarningInfo.open({
      title: mode === 'create' ? 'Create News' : 'Update News',
      message:
        mode === 'create'
          ? 'Are you sure you want to create news ini?'
          : 'Are you sure you want to update news ini?',
      onConfirm: () => {
        if (mode === 'create') {
          mutateCreateNews(data);
        } else if (mode === 'update' && id) {
          mutateUpdateNews({ id, payload: data });
        }
      },
    });
  };

  useEffect(() => {
    if (dataNewsById && (mode === 'view' || mode === 'update')) {
      resetNewsForm(dataNewsById as unknown as TNewsForm);
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataNewsById, mode]);

  return {
    id,
    isUpdate,
    isView,
    dataNewsById,
    isLoadingNewsById,
    isLoadingCreateNews,
    isLoadingUpdateNews,
    onSubmitNewsForm,
    router,
    mode,
    modalWarningInfo,
    handleSubmitNewsForm,
    setValueNewsForm,
    controlNewsForm,
    errorsNewsForm,
    watchNewsForm,
    mutateUploadThumbnail,
    isLoadingUploadThumbnail,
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
