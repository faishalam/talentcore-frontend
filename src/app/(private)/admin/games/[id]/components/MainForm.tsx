import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useGameDetailContext } from '../hooks';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import GameInfo from './mainForm/GameInfo';
import GameDescription from './mainForm/GameDescription';
import GameRoles from './mainForm/GameRoles';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitGameForm,
    onSubmitGameForm,
    isLoadingCreateGame,
    isLoadingUpdateGame,
    mode,
  } = useGameDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  const isSubmitting = isLoadingCreateGame || isLoadingUpdateGame;

  return (
    <>
      <div className="w-full flex flex-col gap-10">
        <form onSubmit={handleSubmitGameForm(onSubmitGameForm)} className="space-y-6">
          <GameInfo />

          <GameDescription />

          <GameRoles />

          {!isView && (
            <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
              <CButtonOutline onClick={() => router.push('/admin/games')}>Cancel</CButtonOutline>

              <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                <span>{isUpdate ? 'Update Game' : 'Save Game'}</span>
              </CButton>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
