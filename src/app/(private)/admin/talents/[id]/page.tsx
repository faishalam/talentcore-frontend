'use client';
import MainForm from './components/MainForm';
import Header from './components/Header';
import QuickTips from './components/QuickTips';
import TalentDetailSkeleton from './components/talentDetailSkeleton';
import useTalentDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';

export default function TalentDetailPage() {
  const { isLoadingTalentById, mode } = useTalentDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (isLoadingTalentById && mode !== 'create'))
    return <TalentDetailSkeleton />;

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
