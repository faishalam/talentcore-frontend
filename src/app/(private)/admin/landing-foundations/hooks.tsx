'use client';

import { createContext, useContext, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useFoundationList from '@/services/landing-cms/useFoundationList';
import useFoundationDelete from '@/services/landing-cms/useFoundationDelete';

import useQuoteFounderList from '@/services/landing-cms/useQuoteFounderList';
import useQuoteFounderDelete from '@/services/landing-cms/useQuoteFounderDelete';

import { TLandingFoundationCms, TLandingQuoteFounderCms } from '@/services/landing-cms/types';

export type TActiveTab = 'foundations' | 'quotes';

const useLandingFoundationsPage = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const [activeTab, setActiveTab] = useState<TActiveTab>('foundations');

  /* Foundations */
  const [foundationPage, setFoundationPage] = useState(1);
  const [foundationLimit, setFoundationLimit] = useState(10);
  const [foundationSearch, setFoundationSearch] = useState('');
  const debouncedFoundationSearch = useDebounce(foundationSearch, 500);

  const { data: dataFoundationList, isPending: isLoadingFoundationList } = useFoundationList({
    params: {
      page: foundationPage,
      limit: foundationLimit,
      search: debouncedFoundationSearch,
    },
    enabled: activeTab === 'foundations',
  });

  const { mutate: mutateFoundationDelete } = useFoundationDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFoundationList'] });
      toast.success('Foundation deleted');
    },
    onError: (error) => toast.error(error?.message),
  });

  const confirmDeleteFoundation = (row: TLandingFoundationCms) => {
    modalWarningInfo.open({
      title: 'Delete Foundation',
      message: 'Are you sure to delete this foundation entry?',
      confirmText: 'Delete',
      onConfirm: () => mutateFoundationDelete(row.id),
    });
  };

  /* Quote Founders */
  const [quotePage, setQuotePage] = useState(1);
  const [quoteLimit, setQuoteLimit] = useState(10);
  const [quoteSearch, setQuoteSearch] = useState('');
  const debouncedQuoteSearch = useDebounce(quoteSearch, 500);

  const { data: dataQuoteList, isPending: isLoadingQuoteList } = useQuoteFounderList({
    params: { page: quotePage, limit: quoteLimit, search: debouncedQuoteSearch },
    enabled: activeTab === 'quotes',
  });

  const { mutate: mutateQuoteDelete } = useQuoteFounderDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useQuoteFounderList'] });
      toast.success('Quote deleted');
    },
    onError: (error) => toast.error(error?.message),
  });

  const confirmDeleteQuote = (row: TLandingQuoteFounderCms) => {
    modalWarningInfo.open({
      title: 'Delete Quote',
      message: 'Are you sure to delete this founder quote?',
      confirmText: 'Delete',
      onConfirm: () => mutateQuoteDelete(row.id),
    });
  };

  return {
    router,
    activeTab,
    setActiveTab,
    // foundations
    dataFoundationList,
    isLoadingFoundationList,
    foundationPage,
    setFoundationPage,
    foundationLimit,
    setFoundationLimit,
    foundationSearch,
    setFoundationSearch,
    confirmDeleteFoundation,
    // quotes
    dataQuoteList,
    isLoadingQuoteList,
    quotePage,
    setQuotePage,
    quoteLimit,
    setQuoteLimit,
    quoteSearch,
    setQuoteSearch,
    confirmDeleteQuote,
  };
};

const Ctx = createContext<ReturnType<typeof useLandingFoundationsPage> | undefined>(undefined);

export const LandingFoundationsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useLandingFoundationsPage();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useLandingFoundationsContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error('LandingFoundationsContext must be used within LandingFoundationsProvider');
  return ctx;
};

export default useLandingFoundationsContext;
