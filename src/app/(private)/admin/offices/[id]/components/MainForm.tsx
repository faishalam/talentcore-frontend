import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useOfficeDetailContext } from '../hooks';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import OfficeBasic from './mainForm/OfficeBasic';
import OfficeContact from './mainForm/OfficeContact';
import OfficeLocation from './mainForm/OfficeLocation';
import OfficeStatus from './mainForm/OfficeStatus';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitOfficeForm,
    onSubmitOfficeForm,
    isLoadingCreateOffice,
    isLoadingUpdateOffice,
    mode,
  } = useOfficeDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  const isSubmitting = isLoadingCreateOffice || isLoadingUpdateOffice;

  return (
    <div className="w-full flex flex-col gap-10">
      <form onSubmit={handleSubmitOfficeForm(onSubmitOfficeForm)} className="space-y-6">
        <OfficeBasic />
        <OfficeContact />
        <OfficeLocation />
        <OfficeStatus />

        {!isView && (
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <CButtonOutline onClick={() => router.push('/admin/offices')}>Cancel</CButtonOutline>

            <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isUpdate ? 'Update Office' : 'Save Office'}</span>
            </CButton>
          </div>
        )}
      </form>
    </div>
  );
}
