'use client';

import { ArrowLeft, ChevronRight, Loader2, Save, Shield } from 'lucide-react';
import Link from 'next/link';
import { Controller } from 'react-hook-form';
import CInput from '@/components/atoms/input';
import { TextArea } from '@/components/atoms/input-text-area';
import useCareerApplicationContext from '../../hooks';
import CButton from '@/components/atoms/button';
import { useI18n } from '@/i18n/I18nProvider';

export default function StaffForm() {
  const { t } = useI18n();
  const {
    staffForm: {
      control,
      handleSubmit,
      formState: { errors },
    },
    onSubmitStaff: onSubmit,
    isLoadingCreateApplication,
  } = useCareerApplicationContext();

  return (
    <div className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 py-24 px-4 max-w-3xl mx-auto">
        <Link
          href="/career"
          className="inline-flex items-center text-ignite-gray-400 hover:text-white text-sm transition-colors mb-10"
        >
          <ArrowLeft size={14} className="mr-2" />
          {t('careerForm.backToCareer')}
        </Link>

        <div className="mb-10">
          <div className="w-14 h-14 bg-gradient-to-br from-ignite-secondary/20 to-ignite-primary/10 clip-corner flex items-center justify-center text-ignite-secondary mb-6">
            <Shield size={28} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
            {t('careerForm.staffTitle')}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ignite-secondary to-ignite-accent">
              {t('careerForm.staffTitleHighlight')}
            </span>
          </h1>
          <p className="text-ignite-gray-400 text-sm">
            {t('careerForm.staffSubtitle')}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5 relative bg-ignite-800 border border-ignite-700 p-8"
        >
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-secondary/20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-secondary/20 pointer-events-none" />

          <Controller
            name="fullname"
            control={control}
            render={({ field }) => (
              <CInput
                {...field}
                inputClassName="bg-ignite-900/30"
                value={field.value ?? ''}
                label={t('careerForm.fullName')}
                placeholder={t('careerForm.fullNamePlaceholder')}
                error={!!errors.fullname}
                helperText={errors.fullname?.message}
              />
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  value={field.value ?? ''}
                  label={t('careerForm.email')}
                  type="email"
                  placeholder={t('careerForm.emailPlaceholder')}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  value={field.value ?? ''}
                  label={t('careerForm.phone')}
                  type="tel"
                  placeholder={t('careerForm.phonePlaceholder')}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                />
              )}
            />
          </div>

          <Controller
            name="cv_url"
            control={control}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                inputClassName="bg-ignite-900/30"
                label={t('careerForm.cvUrl')}
                type="url"
                placeholder={t('careerForm.cvUrlPlaceholder')}
                error={!!errors.cv_url}
                helperText={errors.cv_url?.message}
              />
            )}
          />

          <Controller
            name="experience"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                value={field.value ?? ''}
                label={t('careerForm.experienceStaff')}
                inputClassName="bg-ignite-900/30"
                placeholder={t('careerForm.experienceStaffPlaceholder')}
                rows={4}
                error={!!errors.experience}
                helperText={errors.experience?.message}
              />
            )}
          />

          <div className="pt-2 w-full flex justify-end">
            <CButton type="submit" disabled={isLoadingCreateApplication}>
              {isLoadingCreateApplication ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              <span>{t('careerForm.submitApplication')}</span>
            </CButton>
          </div>
        </form>
      </div>
    </div>
  );
}
