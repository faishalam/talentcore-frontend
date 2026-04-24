'use client';

import useFoundationFormContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import Header from './components/Header';
import MainForm from './components/MainForm';
import QuickTips from './components/QuickTips';
import FormSkeleton from './components/FormSkeleton';
import CoreValuesSection from './components/CoreValuesSection';

export default function FoundationFormPage() {
  const { isCreate, isLoadingFoundation } = useFoundationFormContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (!isCreate && isLoadingFoundation)) return <FormSkeleton />;

  return (
    <div className="w-full flex flex-col gap-10">
      <Header />
      <div className="flex gap-6">
        <div className="w-full min-w-0 space-y-6">
          <MainForm />
          {!isCreate && <CoreValuesSection />}
        </div>
        <div className="hidden lg:block w-1/4 flex-shrink-0">
          <QuickTips />
        </div>
      </div>
    </div>
  );
}
