'use client';

import { Loader2, Save, Type, Eye, Camera, Heart, Plus, Trash2 } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import CInputImagePreview from '@/components/atoms/input-image-preview';
import I18nInput from '@/components/molecules/i18n-input';
import { IconButton } from '@mui/material';
import useFoundationFormContext from '../hooks';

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
    coreValuesFields,
    appendCoreValue,
    removeCoreValue,
  } = useFoundationFormContext();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Camera size={18} />}
          title="Foundation Photo"
          subtitle="Cover image shown in the foundation hero section"
        />
        <Controller
          name="photo_url"
          control={control}
          render={() => (
            <CInputImagePreview
              label="Foundation Photo"
              description="Click or drag to upload foundation photo"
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
          icon={<Type size={18} />}
          title="About Us"
          subtitle="Section heading and supporting paragraph"
        />
        <div className="space-y-6">
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <I18nInput
                label="About Us"
                required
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
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Eye size={18} />}
          title="Vision & Mission"
          subtitle="Vision statement and mission shown in the foundation section"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="vision"
            control={control}
            render={({ field }) => (
              <I18nInput
                label="Vision"
                required
                multiline
                rows={4}
                value={field.value}
                onChange={field.onChange}
                error={!!errors.vision}
                helperText={errors.vision?.message as string | undefined}
              />
            )}
          />
          <Controller
            name="mission"
            control={control}
            render={({ field }) => (
              <I18nInput
                label="Mission"
                required
                multiline
                rows={4}
                value={field.value}
                onChange={field.onChange}
                error={!!errors.mission}
                helperText={errors.mission?.message as string | undefined}
              />
            )}
          />
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <div className="flex items-start justify-between mb-6 gap-3">
          <SectionHeader
            icon={<Heart size={18} />}
            title="Core Values"
            subtitle="Manage core values that belong to this foundation"
          />
          <CButton
            startIcon={<Plus size={14} />}
            size="small"
            onClick={() =>
              appendCoreValue({
                title: { id: '', en: '', zh: '' },
                description: { id: '', en: '', zh: '' },
              })
            }
          >
            Add Value
          </CButton>
        </div>

        {coreValuesFields.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-ignite-700">
            <Heart size={20} className="text-slate-600 mx-auto mb-2" />
            <p className="text-xs text-slate-500">No core values added yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {coreValuesFields.map((field, index) => (
              <div
                key={field.id}
                className="bg-ignite-900/40 border border-ignite-700 p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-black uppercase tracking-widest text-ignite-secondary">
                    Core Value #{index + 1}
                  </p>
                  <IconButton
                    size="small"
                    color="error"
                    title="Remove"
                    onClick={() => removeCoreValue(index)}
                  >
                    <Trash2 size={14} />
                  </IconButton>
                </div>
                <Controller
                  name={`core_values.${index}.title` as const}
                  control={control}
                  render={({ field: f }) => (
                    <I18nInput
                      label="Title"
                      required
                      value={f.value}
                      onChange={f.onChange}
                      error={!!errors.core_values?.[index]?.title}
                      helperText={errors.core_values?.[index]?.title?.message as string | undefined}
                    />
                  )}
                />
                <Controller
                  name={`core_values.${index}.description` as const}
                  control={control}
                  render={({ field: f }) => (
                    <I18nInput
                      label="Description"
                      required
                      multiline
                      rows={3}
                      value={f.value}
                      onChange={f.onChange}
                      error={!!errors.core_values?.[index]?.description}
                      helperText={
                        errors.core_values?.[index]?.description?.message as string | undefined
                      }
                    />
                  )}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
        <CButtonOutline onClick={() => router.push('/admin/landing-foundations')}>
          Cancel
        </CButtonOutline>
        <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          <span>{isCreate ? 'Save Foundation' : 'Update Foundation'}</span>
        </CButton>
      </div>
    </form>
  );
}
