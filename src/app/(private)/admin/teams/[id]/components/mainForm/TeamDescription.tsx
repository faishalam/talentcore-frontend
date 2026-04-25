import { FileText } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useTeamDetailContext } from '../../hooks';
import { TextArea } from '@/components/atoms/input-text-area';
import CInputImagePreview from '@/components/atoms/input-image-preview';

export default function TeamDescription() {
  const {
    controlTeamForm,
    errorsTeamForm,
    watchTeamForm,
    isView,
    mutateUploadLogo,
    isLoadingUploadLogo,
    setValueTeamForm,
  } = useTeamDetailContext();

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

        <Controller
          name="logo_url"
          control={controlTeamForm}
          render={() => (
            <CInputImagePreview
              label="Logo Team *"
              description="Klik atau drag logo team"
              value={watchTeamForm('preview_url') || watchTeamForm('logo_url') || ''}
              disabled={isView}
              loading={isLoadingUploadLogo}
              error={!!errorsTeamForm.logo_url}
              helperText={errorsTeamForm.logo_url?.message}
              onChangeFile={(file) => mutateUploadLogo({ file })}
              onClear={() => {
                setValueTeamForm('logo_url', '', { shouldDirty: true, shouldValidate: true });
                setValueTeamForm('preview_url', '', { shouldDirty: true });
              }}
            />
          )}
        />
      </div>
    </div>
  );
}
