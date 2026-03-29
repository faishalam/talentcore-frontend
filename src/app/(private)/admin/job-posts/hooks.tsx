'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useJobPostList from '@/services/job-posts/useJobPostList';
import useDeleteJobPost from '@/services/job-posts/useDeleteJobPost';
import { TJobPostList } from '@/services/job-posts/types';
import { ColDef } from '@ag-grid-community/core';

const useJobPostManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataJobPostList, isPending: isLoadingJobPostList } = useJobPostList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteJobPost, isPending: isLoadingDeleteJobPost } = useDeleteJobPost({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useJobPostList'] });
      toast.success('Job Post berhasil dihapus');
    },
    onError: (error) => toast.error(error as string),
  });

  const jobPostColumnDefs = useMemo<ColDef<TJobPostList>[]>(() => [], []);

  return {
    dataJobPostList,
    isLoadingJobPostList,
    mutateDeleteJobPost,
    isLoadingDeleteJobPost,
    jobPostColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
  };
};

const JobPostManagementContext = createContext<ReturnType<typeof useJobPostManagement> | undefined>(
  undefined,
);
export const JobPostManagementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useJobPostManagement();
  return (
    <JobPostManagementContext.Provider value={value}>{children}</JobPostManagementContext.Provider>
  );
};
export const useJobPostManagementContext = () => {
  const context = useContext(JobPostManagementContext);
  if (!context)
    throw new Error('JobPostManagementContext must be used within JobPostManagementProvider');
  return context;
};
export default useJobPostManagementContext;
