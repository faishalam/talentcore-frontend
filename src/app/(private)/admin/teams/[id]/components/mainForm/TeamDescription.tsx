import { FileText, Camera } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useTeamDetailContext } from '../../hooks';
import { TextArea } from '@/components/atoms/input-text-area';

export default function TeamDescription() {
  const { controlTeamForm, errorsTeamForm, watchTeamForm, isView } = useTeamDetailContext();

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

      <SectionHeader
        icon={<FileText size={18} />}
        title="Deskripsi & Logo"
        subtitle="Deskripsi singkat dan logo team"
      />

      <div className="space-y-6">
        <Controller
          name="description"
          control={controlTeamForm}
          render={({ field }) => (
            <TextArea
              {...field}
              inputClassName="bg-ignite-900/30"
              label="Deskripsi Team *"
              placeholder="Masukkan deskripsi singkat tentang team"
              error={!!errorsTeamForm.description}
              helperText={errorsTeamForm.description?.message}
              icon={<FileText size={14} />}
              disabled={isView}
            />
          )}
        />

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <Controller
              name="logo_url"
              control={controlTeamForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  label="Logo URL *"
                  placeholder="https://example.com/team-logo.jpg"
                  value={field.value || ''}
                  error={!!errorsTeamForm.logo_url}
                  helperText={errorsTeamForm.logo_url?.message}
                  icon={<Camera size={14} />}
                  disabled={isView}
                />
              )}
            />
          </div>
          {watchTeamForm('logo_url') && !errorsTeamForm.logo_url && (
            <div className="w-28 h-28 flex-shrink-0 bg-ignite-900 border border-ignite-700 clip-corner overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={watchTeamForm('logo_url')}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
