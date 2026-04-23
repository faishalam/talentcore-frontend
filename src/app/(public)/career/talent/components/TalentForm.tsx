'use client';

import { ArrowLeft, Crosshair, Loader2, Save } from 'lucide-react';
import Link from 'next/link';
import { Controller } from 'react-hook-form';
import CInput from '@/components/atoms/input';
import { TextArea } from '@/components/atoms/input-text-area';
import CAutoComplete from '@/components/atoms/auto-complete';
import useCareerApplicationContext from '../../hooks';
import CButton from '@/components/atoms/button';
import { useI18n } from '@/i18n/I18nProvider';

export default function TalentForm() {
  const { t } = useI18n();
  const {
    talentForm: {
      control,
      handleSubmit,
      formState: { errors },
    },
    onSubmitTalent: onSubmit,
    isLoadingCreateApplication,
    gameOptions,
    isLoadingDataGameList,
    selectedGame,
    roleOptions,
    watchedRoleId,
    onGameChange,
    onRoleChange,
    setGameSearch,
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
          <div className="w-14 h-14 bg-gradient-to-br from-ignite-primary/20 to-ignite-accent/10 clip-corner flex items-center justify-center text-ignite-accent mb-6">
            <Crosshair size={28} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
            {t('careerForm.talentTitle')}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ignite-primary to-ignite-accent">
              {t('careerForm.talentTitleHighlight')}
            </span>
          </h1>
          <p className="text-ignite-gray-400 text-sm">{t('careerForm.talentSubtitle')}</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5 relative bg-ignite-800 border border-ignite-700 p-8"
        >
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-primary/20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-primary/20 pointer-events-none" />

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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Controller
              name="game_id"
              control={control}
              render={() => (
                <CAutoComplete
                  variant="dropdown"
                  inputClassName="bg-ignite-900/30"
                  label={t('careerForm.mainGame')}
                  placeholder={
                    isLoadingDataGameList
                      ? t('careerForm.loadingGames')
                      : t('careerForm.selectGame')
                  }
                  options={gameOptions}
                  getOptionLabel={(option) => option.name}
                  isOptionEqualToValue={(option, val) => option.id === val.id}
                  value={selectedGame}
                  onChange={(_, val) => onGameChange(val)}
                  onInputChange={(_, val, reason) => {
                    if (reason === 'input') setGameSearch(val);
                  }}
                  error={!!errors.game_id}
                  helperText={errors.game_id?.message}
                  loading={isLoadingDataGameList}
                  showClearButton
                  onClear={() => onGameChange(null)}
                />
              )}
            />

            <Controller
              name="role_id"
              control={control}
              render={() => (
                <CAutoComplete
                  variant="dropdown"
                  inputClassName="bg-ignite-900/30"
                  label={t('careerForm.role')}
                  placeholder={
                    !selectedGame ? t('careerForm.selectGameFirst') : t('careerForm.selectRole')
                  }
                  options={roleOptions}
                  getOptionLabel={(option) => option.name}
                  isOptionEqualToValue={(option, val) => option.id === val.id}
                  value={roleOptions.find((r) => r.id === watchedRoleId) ?? null}
                  onChange={(_, val) => onRoleChange(val)}
                  disabled={!selectedGame}
                  error={!!errors.role_id}
                  helperText={errors.role_id?.message}
                  showClearButton
                  onClear={() => onRoleChange(null)}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Controller
              name="ign"
              control={control}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  value={field.value ?? ''}
                  label={t('careerForm.ign')}
                  placeholder={t('careerForm.ignPlaceholder')}
                  error={!!errors.ign}
                  helperText={errors.ign?.message}
                />
              )}
            />
            <Controller
              name="rank"
              control={control}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  value={field.value ?? ''}
                  label={t('careerForm.currentRank')}
                  placeholder={t('careerForm.rankPlaceholder')}
                  error={!!errors.rank}
                  helperText={errors.rank?.message}
                />
              )}
            />
          </div>

          <Controller
            name="experience"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                inputClassName="bg-ignite-900/30"
                value={field.value ?? ''}
                label={t('careerForm.experienceTalent')}
                placeholder={t('careerForm.experienceTalentPlaceholder')}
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
