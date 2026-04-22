import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useFaqDetailContext } from '../hooks';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import FaqContent from './mainForm/FaqContent';
import FaqVisibility from './mainForm/FaqVisibility';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitFaqForm,
    onSubmitFaqForm,
    isLoadingCreateFaq,
    isLoadingUpdateFaq,
    mode,
  } = useFaqDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  const isSubmitting = isLoadingCreateFaq || isLoadingUpdateFaq;

  return (
    <div className="w-full flex flex-col gap-10">
      <form onSubmit={handleSubmitFaqForm(onSubmitFaqForm)} className="space-y-6">
        <FaqContent />

        <FaqVisibility />

        {!isView && (
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <CButtonOutline onClick={() => router.push('/admin/faqs')}>Cancel</CButtonOutline>

            <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isUpdate ? 'Update FAQ' : 'Save FAQ'}</span>
            </CButton>
          </div>
        )}
      </form>
    </div>
  );
}
