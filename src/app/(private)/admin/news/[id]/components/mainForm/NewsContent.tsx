import { Code } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useNewsDetailContext } from '../../hooks';
import CTinyMCE from '@/components/molecules/tinyMCE';

export default function NewsContent() {
  const { controlNewsForm, errorsNewsForm, mode } = useNewsDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

      <SectionHeader
        icon={<Code size={18} />}
        title="Konten"
        subtitle="Full news content using rich text editor"
      />

      <div className="space-y-2">
        <label className="text-xs font-medium text-white tracking-wide">
          Konten <span className="text-ignite-primary">*</span>
        </label>
        <Controller
          name="content"
          control={controlNewsForm}
          render={({ field }) => (
            <div className="border border-ignite-700 overflow-hidden">
              <CTinyMCE
                value={field.value ?? ''}
                onChange={(val) => field.onChange(val)}
                disabled={isView}
                height={700}
                placeholder="Tulis konten berita di sini..."
              />
            </div>
          )}
        />
        {errorsNewsForm.content && (
          <p className="mt-1 text-xs text-ignite-primary">*{errorsNewsForm.content.message}</p>
        )}
      </div>
    </div>
  );
}
