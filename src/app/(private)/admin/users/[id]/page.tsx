'use client';
import useUserDetailContext from './hooks';
import useGlobalContext from '@/app/(private)/hooks';
import MainForm from './components/MainForm';
import Header from './components/Header';
import QuickTips from './components/QuickTips';
import UserDetailSkeleton from './components/userDetailSkeleton';

export default function UserDetailPage() {
  const { isLoadingUserById, mode } = useUserDetailContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (isLoadingUserById && mode !== 'create'))
    return <UserDetailSkeleton />;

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
