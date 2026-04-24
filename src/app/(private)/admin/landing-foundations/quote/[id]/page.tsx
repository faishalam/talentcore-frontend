'use client';

import useQuoteFormContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import Header from './components/Header';
import MainForm from './components/MainForm';
import QuickTips from './components/QuickTips';
import FormSkeleton from './components/FormSkeleton';

export default function QuoteFormPage() {
  const { isCreate, isLoadingQuote } = useQuoteFormContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (!isCreate && isLoadingQuote)) return <FormSkeleton />;

  return (
    <div className="w-full flex flex-col gap-10">
      <Header />
      <div className="flex gap-6">
        <div className="w-full min-w-0">
          <MainForm />
        </div>
        <div className="hidden lg:block w-1/4 flex-shrink-0">
          <QuickTips />
        </div>
      </div>
    </div>
  );
}
