import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useNewsDetailContext } from '../hooks';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import NewsInfo from './mainForm/NewsInfo';
import NewsDescription from './mainForm/NewsDescription';
import NewsContent from './mainForm/NewsContent';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitNewsForm,
    onSubmitNewsForm,
    isLoadingCreateNews,
    isLoadingUpdateNews,
    mode,
  } = useNewsDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  const isSubmitting = isLoadingCreateNews || isLoadingUpdateNews;

  return (
    <div className="w-full flex flex-col gap-10">
      <form onSubmit={handleSubmitNewsForm(onSubmitNewsForm)} className="space-y-6">
        <NewsInfo />

        <NewsDescription />

        <NewsContent />

        {!isView && (
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <CButtonOutline onClick={() => router.push('/admin/news')}>Cancel</CButtonOutline>

            <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isUpdate ? 'Update News' : 'Save News'}</span>
            </CButton>
          </div>
        )}
      </form>
    </div>
  );
}
