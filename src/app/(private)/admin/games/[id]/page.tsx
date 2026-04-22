'use client';
import useGameDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import MainForm from './components/MainForm';
import Header from './components/Header';
import QuickTips from './components/QuickTips';
import GameDetailSkeleton from './components/gameDetailSkeleton';

export default function GameDetailPage() {
  const { isLoadingGameById, mode } = useGameDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (isLoadingGameById && mode !== 'create'))
    return <GameDetailSkeleton />;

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
