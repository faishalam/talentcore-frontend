'use client';

import { Loader2, Save, Type, MessageSquare, Film, Eye } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import CInput from '@/components/atoms/input';
import I18nInput from '@/components/molecules/i18n-input';
import useGalleryVideoFormContext from '../hooks';
import { buildYoutubeEmbedUrl, isValidYoutubeUrl } from '@/utils/youtube';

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
  const { control, errors, handleSubmit, onSubmit, isSubmitting, router, isCreate, watch } =
    useGalleryVideoFormContext();

  const currentUrl = watch('content_url');
  const embedUrl = buildYoutubeEmbedUrl(currentUrl);
  const validUrl = isValidYoutubeUrl(currentUrl);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* YouTube URL */}
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Film size={18} />}
          title="YouTube URL"
          subtitle="Paste any YouTube link (watch, youtu.be, embed, or shorts)"
        />
        <Controller
          name="content_url"
          control={control}
          render={({ field }) => (
            <CInput
              label="YouTube URL"
              required
              placeholder="https://www.youtube.com/watch?v=..."
              value={field.value ?? ''}
              onChange={field.onChange}
              error={!!errors.content_url}
              helperText={errors.content_url?.message}
              showClearButton
              onClear={() => field.onChange('')}
            />
          )}
        />

        {/* Live preview */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <Eye size={14} className="text-slate-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Live Preview
            </span>
          </div>
          {validUrl && embedUrl ? (
            <div className="relative w-full aspect-video bg-black border border-ignite-700 overflow-hidden">
              <iframe
                src={embedUrl}
                title="YouTube preview"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="w-full aspect-video bg-ignite-900 border border-dashed border-ignite-700 flex flex-col items-center justify-center gap-2 text-slate-500">
              <Film size={36} />
              <span className="text-xs uppercase tracking-widest">
                {currentUrl ? 'Invalid YouTube URL' : 'Paste a YouTube URL to preview'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Title */}
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<Type size={18} />}
          title="Title"
          subtitle="Title shown next to the video on the public gallery"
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

      {/* Description */}
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <SectionHeader
          icon={<MessageSquare size={18} />}
          title="Description"
          subtitle="Optional caption to display under the video"
        />
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <I18nInput
              label="Description"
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

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
        <CButtonOutline onClick={() => router.push('/admin/gallery')}>Cancel</CButtonOutline>
        <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          <span>{isCreate ? 'Save Video' : 'Update Video'}</span>
        </CButton>
      </div>
    </form>
  );
}
