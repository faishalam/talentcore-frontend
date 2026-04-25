import { Newspaper, Tag } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import CAutoComplete from '@/components/atoms/auto-complete';
import CInputImagePreview from '@/components/atoms/input-image-preview';
import { useNewsDetailContext } from '../../hooks';

const TYPE_OPTIONS = [
  { value: 'news', label: 'News' },
  { value: 'program', label: 'Program' },
];

export default function NewsInfo() {
  const {
    controlNewsForm,
    errorsNewsForm,
    mode,
    mutateUploadThumbnail,
    isLoadingUploadThumbnail,
    setValueNewsForm,
  } = useNewsDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<Newspaper size={18} />}
        title="Informasi News"
        subtitle="Judul, tipe, dan thumbnail berita"
      />

      <div className="space-y-6">
        <Controller
          name="title"
          control={controlNewsForm}
          render={({ field }) => (
            <CInput
              {...field}
              inputClassName="bg-ignite-900/30"
              label="Judul *"
              placeholder="Masukkan judul berita"
              error={!!errorsNewsForm.title}
              helperText={errorsNewsForm.title?.message}
              icon={<Newspaper size={14} />}
              disabled={isView}
            />
          )}
        />

        <Controller
          name="type"
          control={controlNewsForm}
          render={({ field }) => (
            <CAutoComplete
              options={TYPE_OPTIONS}
              getOptionLabel={(opt) => opt.label}
              isOptionEqualToValue={(opt, val) => opt.value === val.value}
              value={TYPE_OPTIONS.find((opt) => opt.value === field.value) ?? null}
              onChange={(_, selected) => field.onChange(selected?.value ?? '')}
              variant="dropdown"
              label="Type *"
              showClearButton
              placeholder="Select news type"
              icon={<Tag size={14} />}
              inputClassName="bg-ignite-900/30"
              error={!!errorsNewsForm.type}
              helperText={errorsNewsForm.type?.message}
              disabled={isView}
            />
          )}
        />

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <Controller
              name="thumbnail_url"
              control={controlNewsForm}
              render={({ field }) => (
                <CInputImagePreview
                  label="Thumbnail *"
                  required
                  value={field.value ?? ''}
                  loading={isLoadingUploadThumbnail}
                  disabled={isView}
                  error={!!errorsNewsForm.thumbnail_url}
                  helperText={errorsNewsForm.thumbnail_url?.message}
                  onChangeFile={(file) => mutateUploadThumbnail({ file })}
                  onClear={() => setValueNewsForm('thumbnail_url', '')}
                  maxSize={5 * 1024 * 1024}
                  description="PNG, JPG, WEBP up to 5MB. Will be uploaded to MinIO."
                />
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
