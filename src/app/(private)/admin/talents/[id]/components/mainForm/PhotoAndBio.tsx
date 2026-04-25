import { FileText, Camera } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TextArea } from '@/components/atoms/input-text-area';
import useTalentDetailContext from '../../hooks';
import { Controller } from 'react-hook-form';
import CInputImagePreview from '@/components/atoms/input-image-preview';

export default function PhotoAndBio() {
  const {
    watchTalentForm,
    controlTalentForm,
    errorsTalentForm,
    mode,
    mutateUploadPhoto,
    isLoadingUploadPhoto,
    setValuleTalentForm,
  } = useTalentDetailContext();
  const isView = mode === 'view';
  return (
    <>
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

        <SectionHeader
          icon={<Camera size={18} />}
          title="Foto & Bio"
          subtitle="Foto profil dan deskripsi talent"
        />

        <div className="space-y-6">
          {/* Photo Upload with Preview */}
          <div>
            <Controller
              name="photo_url"
              control={controlTalentForm}
              render={() => (
                <CInputImagePreview
                  label="Foto Talent *"
                  description="Klik atau drag foto talent"
                  value={watchTalentForm('preview_url') || watchTalentForm('photo_url') || ''}
                  disabled={isView}
                  loading={isLoadingUploadPhoto}
                  error={!!errorsTalentForm.photo_url}
                  helperText={errorsTalentForm.photo_url?.message}
                  onChangeFile={(file) => mutateUploadPhoto({ file })}
                  onClear={() => {
                    setValuleTalentForm('photo_url', '', {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                    setValuleTalentForm('preview_url', '', { shouldDirty: true });
                  }}
                />
              )}
            />
          </div>

          {/* Bio */}
          <div>
            <Controller
              name="bio"
              control={controlTalentForm}
              render={({ field }) => (
                <TextArea
                  inputClassName="bg-ignite-900/30"
                  label="Bio *"
                  placeholder="Ceritakan tentang talent ini..."
                  value={field.value || ''}
                  onChange={field.onChange}
                  maxLength={500}
                  rows={4}
                  error={!!errorsTalentForm.bio}
                  helperText={errorsTalentForm.bio?.message}
                  icon={<FileText size={14} />}
                  disabled={isView}
                />
              )}
            />
            <div className="flex justify-end mt-1">
              <span className="text-[10px] text-slate-400">
                {watchTalentForm('bio')?.length || 0}/500
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
