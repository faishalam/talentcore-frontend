import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTeamDetailContext } from '../hooks';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import TeamInfo from './mainForm/TeamInfo';
import TeamDescription from './mainForm/TeamDescription';
import TeamRoster from './mainForm/TeamRoster';
import AssignTalentModal from './AssignTalentModal';

export default function MainForm() {
  const {
    isView,
    handleSubmitTeamForm,
    onSubmitTeamForm,
    isLoadingTeamCreate,
    isLoadingTeamUpdate,
    mode,
  } = useTeamDetailContext();
  const router = useRouter();
  const isSubmitting = isLoadingTeamCreate || isLoadingTeamUpdate;

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmitTeamForm(onSubmitTeamForm)} className="space-y-4">
        <TeamInfo />
        <TeamDescription />
        <TeamRoster />

        {!isView && (
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <CButtonOutline onClick={() => router.push('/admin/teams')}>Cancel</CButtonOutline>
            <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{mode === 'update' ? 'Update Team' : 'Save Team'}</span>
            </CButton>
          </div>
        )}
      </form>

      <AssignTalentModal />
    </div>
  );
}
