'use client';
import useOfficeDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import MainForm from './components/MainForm';
import Header from './components/Header';
import QuickTips from './components/QuickTips';
import OfficeDetailSkeleton from './components/officeDetailSkeleton';

export default function OfficeDetailPage() {
  const { isLoadingOfficeById, mode } = useOfficeDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (isLoadingOfficeById && mode !== 'create'))
    return <OfficeDetailSkeleton />;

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
