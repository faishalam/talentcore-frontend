'use client';

import { Loader2, Save, Tag, MessageSquare, ListChecks } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import I18nInput from '@/components/molecules/i18n-input';
import useAdvantageFormContext from '../hooks';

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
    useAdvantageFormContext();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Tag size={18} />}
          title="Label & Title"
          subtitle="Small label badge above and the main section title"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="label"
            control={control}
            render={({ field }) => (
              <I18nInput
                label="Label"
                required
                value={field.value}
                onChange={field.onChange}
                error={!!errors.label}
                helperText={errors.label?.message as string | undefined}
              />
            )}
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
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<MessageSquare size={18} />}
          title="Description"
          subtitle="Short paragraph supporting the section title"
        />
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

      {isCreate && (
        <div className="bg-ignite-secondary/5 border border-ignite-secondary/20 p-4 flex items-start gap-3">
          <ListChecks size={16} className="text-ignite-secondary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-slate-300 leading-relaxed">
            <span className="text-ignite-secondary font-black uppercase tracking-widest">Tip:</span>{' '}
            After saving, you can add feature items (icon + title + description) to this section on
            the same edit page.
          </p>
        </div>
      )}

      <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
        <CButtonOutline onClick={() => router.push('/admin/landing-headlines')}>
          Cancel
        </CButtonOutline>
        <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          <span>{isCreate ? 'Save Section' : 'Update Section'}</span>
        </CButton>
      </div>
    </form>
  );
}
