'use client';

import { Loader2, Save, User, Quote, Camera } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import CInputImagePreview from '@/components/atoms/input-image-preview';
import I18nInput from '@/components/molecules/i18n-input';
import useQuoteFormContext from '../hooks';

const SectionHeader = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <div className="flex items-start gap-4 mb-6">
    <div className="w-10 h-10 bg-ignite-primary/10 border border-ignite-primary/20 flex items-center justify-center clip-corner flex-shrink-0">
      <span className="text-ignite-primary">{icon}</span>
    </div>
    <div>
      <h3 className="text-sm font-black text-white uppercase tracking-widest">{title}</h3>
      <p className="text-slate-400 text-xs mt-1">{subtitle}</p>
    </div>
  </div>
);

export default function MainForm() {
  const {
    control,
    errors,
    handleSubmit,
    onSubmit,
    isSubmitting,
    router,
    isCreate,
    watch,
    setValue,
    mutateUploadPhoto,
    isLoadingUploadPhoto,
  } = useQuoteFormContext();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Camera size={18} />}
          title="Founder Photo"
          subtitle="Photo of the founder shown above the quote"
        />
        <Controller
          name="photo_url"
          control={control}
          render={() => (
            <CInputImagePreview
              label="Founder Photo"
              description="Click or drag to upload founder photo"
              value={watch('preview_url') || watch('photo_url') || ''}
              loading={isLoadingUploadPhoto}
              error={!!errors.photo_url}
              helperText={errors.photo_url?.message}
              onChangeFile={(file) => mutateUploadPhoto({ file })}
              onClear={() => {
                setValue('photo_url', '', { shouldDirty: true, shouldValidate: true });
                setValue('preview_url', '', { shouldDirty: true });
              }}
            />
          )}
        />
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<User size={18} />}
          title="Founder"
          subtitle="Founder name shown above the quote"
        />
        <Controller
          name="founder_name"
          control={control}
          render={({ field }) => (
            <I18nInput
              label="Founder Name"
              required
              value={field.value}
              onChange={field.onChange}
              error={!!errors.founder_name}
              helperText={errors.founder_name?.message as string | undefined}
            />
          )}
        />
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Quote size={18} />}
          title="Quote"
          subtitle="Inspirational quote text — keep it concise"
        />
        <Controller
          name="quote"
          control={control}
          render={({ field }) => (
            <I18nInput
              label="Quote"
              required
              multiline
              rows={5}
              value={field.value}
              onChange={field.onChange}
              error={!!errors.quote}
              helperText={errors.quote?.message as string | undefined}
            />
          )}
        />
      </div>

      <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
        <CButtonOutline onClick={() => router.push('/admin/landing-foundations')}>
          Cancel
        </CButtonOutline>
        <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          <span>{isCreate ? 'Save Quote' : 'Update Quote'}</span>
        </CButton>
      </div>
    </form>
  );
}
