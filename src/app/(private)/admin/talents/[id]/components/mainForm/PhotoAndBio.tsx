import { Camera, FileText } from 'lucide-react';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { TextArea } from '@/components/atoms/input-text-area';
import useTalentDetailContext from '../../hooks';
import { Controller } from 'react-hook-form';

export default function PhotoAndBio() {
  const { watchTalentForm, controlTalentForm, errorsTalentForm, mode } = useTalentDetailContext();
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
          {/* Photo URL with Preview */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <Controller
                name="photo_url"
                control={controlTalentForm}
                render={({ field }) => (
                  <CInput
                    {...field}
                    inputClassName="bg-ignite-900/30"
                    label="Photo URL *"
                    placeholder="https://example.com/photo.jpg"
                    error={!!errorsTalentForm.photo_url}
                    helperText={errorsTalentForm.photo_url?.message}
                    icon={<Camera size={14} />}
                    disabled={isView}
                  />
                )}
              />
            </div>
            {watchTalentForm('photo_url') && !errorsTalentForm.photo_url && (
              <div className="w-28 h-28 flex-shrink-0 bg-ignite-900 border border-ignite-700 clip-corner overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={watchTalentForm('photo_url')}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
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
