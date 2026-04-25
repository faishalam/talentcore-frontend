import { z } from 'zod';
import { isValidYoutubeUrl } from '@/utils/youtube';

export const i18nTextSchema = z
  .object({
    id: z.string().optional(),
    en: z.string().optional(),
    zh: z.string().optional(),
  })
  .refine((v) => !!(v.id?.trim() || v.en?.trim() || v.zh?.trim()), {
    message: 'At least one locale (id / en / zh) must be filled',
  });

export const i18nTextSchemaOptional = z
  .object({
    id: z.string().optional(),
    en: z.string().optional(),
    zh: z.string().optional(),
  })
  .optional();

/* ---------- Image ---------- */
export const galleryImageFormSchema = z.object({
  type: z.literal('image'),
  title: i18nTextSchema,
  description: i18nTextSchemaOptional,
  content_url: z.string().min(1, 'Image is required'),
  /** UI preview only; not submitted to backend. */
  preview_url: z.string().optional(),
});
export type TGalleryImageForm = z.infer<typeof galleryImageFormSchema>;

/* ---------- Video ---------- */
export const galleryVideoFormSchema = z.object({
  type: z.literal('video'),
  title: i18nTextSchema,
  description: i18nTextSchemaOptional,
  content_url: z
    .string()
    .min(1, 'YouTube URL is required')
    .refine((v) => isValidYoutubeUrl(v), {
      message: 'Must be a valid YouTube URL',
    }),
});
export type TGalleryVideoForm = z.infer<typeof galleryVideoFormSchema>;

/* ---------- Union ---------- */
export const galleryFormSchema = z.discriminatedUnion('type', [
  galleryImageFormSchema,
  galleryVideoFormSchema,
]);
export type TGalleryForm = z.infer<typeof galleryFormSchema>;
