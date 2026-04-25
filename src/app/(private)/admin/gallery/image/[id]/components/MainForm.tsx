'use client';

import { Loader2, Save, Camera, Type, MessageSquare } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import CInputImagePreview from '@/components/atoms/input-image-preview';
import I18nInput from '@/components/molecules/i18n-input';
import useGalleryImageFormContext from '../hooks';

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
  } = useGalleryImageFormContext();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Photo */}
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Camera size={18} />}
          title="Photo"
          subtitle="Upload an image to MinIO storage"
        />
        <Controller
          name="content_url"
          control={control}
          render={() => (
            <CInputImagePreview
              label="Gallery Image"
              required
              description="Click or drag to upload an image"
              value={watch('preview_url') || watch('content_url') || ''}
              loading={isLoadingUploadPhoto}
              error={!!errors.content_url}
              helperText={errors.content_url?.message}
              onChangeFile={(file) => mutateUploadPhoto({ file })}
              onClear={() => {
                setValue('content_url', '', { shouldDirty: true, shouldValidate: true });
                setValue('preview_url', '', { shouldDirty: true });
              }}
            />
          )}
        />
      </div>

      {/* Title */}
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Type size={18} />}
          title="Title"
          subtitle="Title shown next to the image on the public gallery"
        />
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <I18nInput
              label="Title"
              required
              value={field.value}
              onChange={field.onChange}
              error={!!errors.title}
              helperText={errors.title?.message as string | undefined}
            />
          )}
        />
      </div>

      {/* Description */}
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<MessageSquare size={18} />}
          title="Description"
          subtitle="Optional caption to display under the image"
        />
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <I18nInput
              label="Description"
              multiline
              rows={4}
              value={field.value}
              onChange={field.onChange}
              error={!!errors.description}
              helperText={errors.description?.message as string | undefined}
            />
          )}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
        <CButtonOutline onClick={() => router.push('/admin/gallery')}>Cancel</CButtonOutline>
        <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          <span>{isCreate ? 'Save Image' : 'Update Image'}</span>
        </CButton>
      </div>
    </form>
  );
}
