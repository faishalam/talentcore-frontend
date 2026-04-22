'use client';
import useMatchDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import Header from './components/Header';
import MainForm from './components/MainForm';
import QuickTips from './components/QuickTips';
import MatchDetailSkeleton from './components/matchDetailSkeleton';

export default function MatchDetailPage() {
  const { isLoadingMatchById, mode } = useMatchDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();
  const isLoading = isLoadingDataProfile || (mode !== 'create' && isLoadingMatchById);

  if (isLoading) return <MatchDetailSkeleton />;

  return (
    <div className="w-full flex flex-col gap-6">
      <Header />
      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-3">
          <MainForm />
        </div>
        <div className="col-span-1">
          <QuickTips />
        </div>
      </div>
    </div>
  );
}
