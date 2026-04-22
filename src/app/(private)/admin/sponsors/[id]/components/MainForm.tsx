import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSponsorDetailContext } from '../hooks';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import SponsorInfo from './mainForm/SponsorInfo';
import SponsorPreview from './mainForm/SponsorPreview';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitSponsorForm,
    onSubmitSponsorForm,
    isLoadingCreateSponsor,
    isLoadingUpdateSponsor,
    mode,
  } = useSponsorDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  const isSubmitting = isLoadingCreateSponsor || isLoadingUpdateSponsor;

  return (
    <div className="w-full flex flex-col gap-10">
      <form onSubmit={handleSubmitSponsorForm(onSubmitSponsorForm)} className="space-y-6">
        <SponsorInfo />

        <SponsorPreview />

        {!isView && (
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <CButtonOutline onClick={() => router.push('/admin/sponsors')}>Cancel</CButtonOutline>

            <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isUpdate ? 'Update Sponsor' : 'Save Sponsor'}</span>
            </CButton>
          </div>
        )}
      </form>
    </div>
  );
}
