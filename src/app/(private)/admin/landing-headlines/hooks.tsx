'use client';

import { createContext, useContext, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useHeadlineList from '@/services/landing-cms/useHeadlineList';
import useHeadlineDelete from '@/services/landing-cms/useHeadlineDelete';

import useAdvantageList from '@/services/landing-cms/useAdvantageList';
import useAdvantageDelete from '@/services/landing-cms/useAdvantageDelete';

import { TLandingHeadlineCms, TLandingAdvantageCms } from '@/services/landing-cms/types';

export type TActiveTab = 'headlines' | 'advantages';

const useLandingHeadlinesPage = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();

  const [activeTab, setActiveTab] = useState<TActiveTab>('headlines');

  /* Headlines */
  const [headlinePage, setHeadlinePage] = useState(1);
  const [headlineLimit, setHeadlineLimit] = useState(10);
  const [headlineSearch, setHeadlineSearch] = useState('');
  const debouncedHeadlineSearch = useDebounce(headlineSearch, 500);

  const { data: dataHeadlineList, isPending: isLoadingHeadlineList } = useHeadlineList({
    params: { page: headlinePage, limit: headlineLimit, search: debouncedHeadlineSearch },
    enabled: activeTab === 'headlines',
  });

  const { mutate: mutateHeadlineDelete } = useHeadlineDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useHeadlineList'] });
      toast.success('Headline deleted');
    },
    onError: (error) => toast.error(error?.message),
  });

  const confirmDeleteHeadline = (row: TLandingHeadlineCms) => {
    modalWarningInfo.open({
      title: 'Delete Headline',
      message: 'Are you sure to delete this headline? This action cannot be undone.',
      confirmText: 'Delete',
      onConfirm: () => mutateHeadlineDelete(row.id),
    });
  };

  /* Advantages */
  const [advantagePage, setAdvantagePage] = useState(1);
  const [advantageLimit, setAdvantageLimit] = useState(10);
  const [advantageSearch, setAdvantageSearch] = useState('');
  const debouncedAdvantageSearch = useDebounce(advantageSearch, 500);

  const { data: dataAdvantageList, isPending: isLoadingAdvantageList } = useAdvantageList({
    params: { page: advantagePage, limit: advantageLimit, search: debouncedAdvantageSearch },
    enabled: activeTab === 'advantages',
  });

  const { mutate: mutateAdvantageDelete } = useAdvantageDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageList'] });
      toast.success('Advantage deleted');
    },
    onError: (error) => toast.error(error?.message),
  });

  const confirmDeleteAdvantage = (row: TLandingAdvantageCms) => {
    modalWarningInfo.open({
      title: 'Delete Advantage',
      message: 'Are you sure to delete this advantage and all its items?',
      confirmText: 'Delete',
      onConfirm: () => mutateAdvantageDelete(row.id),
    });
  };

  return {
    router,
    activeTab,
    setActiveTab,
    // headlines
    dataHeadlineList,
    isLoadingHeadlineList,
    headlinePage,
    setHeadlinePage,
    headlineLimit,
    setHeadlineLimit,
    headlineSearch,
    setHeadlineSearch,
    confirmDeleteHeadline,
    // advantages
    dataAdvantageList,
    isLoadingAdvantageList,
    advantagePage,
    setAdvantagePage,
    advantageLimit,
    setAdvantageLimit,
    advantageSearch,
    setAdvantageSearch,
    confirmDeleteAdvantage,
  };
};

const Ctx = createContext<ReturnType<typeof useLandingHeadlinesPage> | undefined>(undefined);

export const LandingHeadlinesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useLandingHeadlinesPage();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useLandingHeadlinesContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('LandingHeadlinesContext must be used within LandingHeadlinesProvider');
  return ctx;
};

export default useLandingHeadlinesContext;
