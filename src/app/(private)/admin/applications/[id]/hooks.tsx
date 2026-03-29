'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useApplicationById from '@/services/applications/useApplicationById';

const useApplicationDetail = () => {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const { data: dataApplicationById, isPending: isLoadingApplicationById } = useApplicationById({
    params: { id },
  });
  return { id, dataApplicationById, isLoadingApplicationById, router };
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
  if (!context)
    throw new Error('ApplicationDetailContext must be used within ApplicationDetailProvider');
  return context;
};
export default useApplicationDetailContext;
