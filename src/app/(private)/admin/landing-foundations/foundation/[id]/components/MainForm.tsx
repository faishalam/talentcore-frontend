'use client';

import { Loader2, Save, Type, Eye, Target } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import I18nInput from '@/components/molecules/i18n-input';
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
  const { control, errors, handleSubmit, onSubmit, isSubmitting, router, isCreate } =
    useFoundationFormContext();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Type size={18} />}
          title="Title & Description"
          subtitle="Section heading and supporting paragraph"
        />
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <Controller
              name="title_highlight"
              control={control}
              render={({ field }) => (
                <I18nInput
                  label="Title Highlight"
                  required
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.title_highlight}
                  helperText={errors.title_highlight?.message as string | undefined}
                />
              )}
            />
          </div>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <I18nInput
                label="Description"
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

      {isCreate && (
        <div className="bg-ignite-secondary/5 border border-ignite-secondary/20 p-4 flex items-start gap-3">
          <Target size={16} className="text-ignite-secondary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-slate-300 leading-relaxed">
            <span className="text-ignite-secondary font-black uppercase tracking-widest">Tip:</span>{' '}
            After saving, you can manage core values for this foundation on the same edit page.
          </p>
        </div>
      )}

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
