'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useJobPostById from '@/services/job-posts/useJobPostById';
import useCreateJobPost from '@/services/job-posts/useCreateJobPost';
import useUpdateJobPost from '@/services/job-posts/useUpdateJobPost';
import { jobPostFormSchema, TJobPostForm } from './validator';

const useJobPostDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TJobPostForm>({
    resolver: zodResolver(jobPostFormSchema),
    defaultValues: {},
  });
  const { data: dataJobPostById, isPending: isLoadingJobPostById } = useJobPostById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateJobPost, isPending: isLoadingCreateJobPost } = useCreateJobPost({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useJobPostList'] });
      toast.success('Job Post berhasil dibuat');
      router.push('/admin/job-posts');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateJobPost, isPending: isLoadingUpdateJobPost } = useUpdateJobPost({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useJobPostList'] });
      queryClient.invalidateQueries({ queryKey: ['useJobPostById', id] });
      toast.success('Job Post berhasil diperbarui');
      router.push('/admin/job-posts');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TJobPostForm) => {
    if (isEdit) mutateUpdateJobPost({ id, payload: data });
    else mutateCreateJobPost(data);
  };
  return {
    id,
    isEdit,
    form,
    dataJobPostById,
    isLoadingJobPostById,
    isLoadingCreateJobPost,
    isLoadingUpdateJobPost,
    onSubmit,
    router,
  };
};

const JobPostDetailContext = createContext<ReturnType<typeof useJobPostDetail> | undefined>(
  undefined,
);
export const JobPostDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useJobPostDetail();
  return <JobPostDetailContext.Provider value={value}>{children}</JobPostDetailContext.Provider>;
};
export const useJobPostDetailContext = () => {
  const context = useContext(JobPostDetailContext);
  if (!context) throw new Error('JobPostDetailContext must be used within JobPostDetailProvider');
  return context;
};
export default useJobPostDetailContext;
