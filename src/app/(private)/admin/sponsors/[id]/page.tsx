'use client';
import useSponsorDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import MainForm from './components/MainForm';
import Header from './components/Header';
import QuickTips from './components/QuickTips';
import SponsorDetailSkeleton from './components/sponsorDetailSkeleton';

export default function SponsorDetailPage() {
  const { isLoadingSponsorById, mode } = useSponsorDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (isLoadingSponsorById && mode !== 'create'))
    return <SponsorDetailSkeleton />;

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
