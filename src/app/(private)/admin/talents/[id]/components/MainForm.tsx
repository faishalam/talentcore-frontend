import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTalentDetailContext } from '../hooks';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import IdentityInfo from './mainForm/IdentityInfo';
import GameStatistics from './mainForm/GameStatistics';
import PhotoAndBio from './mainForm/PhotoAndBio';
import Achievements from './mainForm/Achievements';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitTalentForm,
    onSubmitTalentForm,
    isLoadingTalentCreate,
    isLoadingUpdateTalent,
    mode,
  } = useTalentDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  return (
    <>
      <div className="w-full flex flex-col gap-10">
        <form onSubmit={handleSubmitTalentForm(onSubmitTalentForm)} className="space-y-6">
          <IdentityInfo />

          {/* <GameStatistics /> */}

          <PhotoAndBio />

          <Achievements />

          {!isView && (
            <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
              <CButtonOutline onClick={() => router.push('/admin/talents')}>Cancel</CButtonOutline>

              <CButton
                type="submit"
                loading={isLoadingTalentCreate || isLoadingUpdateTalent}
                disabled={isLoadingTalentCreate}
              >
                {isLoadingTalentCreate ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                <span>{isUpdate ? 'Update Talent' : 'Save Talent'}</span>
              </CButton>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
