'use client';
import useTeamDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import Header from './components/Header';
import MainForm from './components/MainForm';
import QuickTips from './components/QuickTips';
import TeamDetailSkeleton from './components/teamDetailSkeleton';

export default function TeamDetailPage() {
  const { isLoadingTeamById, mode } = useTeamDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();
  const isLoading = isLoadingDataProfile || (mode !== 'create' && isLoadingTeamById);

  if (isLoading) return <TeamDetailSkeleton />;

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
