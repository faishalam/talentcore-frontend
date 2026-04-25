import { z } from 'zod';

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

/* ---------- Headlines ---------- */
export const headlineFormSchema = z.object({
  photo_url: z.string().url('Photo URL is invalid').or(z.literal('')).optional(),
  preview_url: z.string().optional(),
  photo_description: i18nTextSchema,
  title: i18nTextSchema,
  description: i18nTextSchema,
});
export type THeadlineForm = z.infer<typeof headlineFormSchema>;

/* ---------- Advantages ---------- */
export const advantageItemFormSchema = z.object({
  title: i18nTextSchema,
  description: i18nTextSchema,
});
export type TAdvantageItemForm = z.infer<typeof advantageItemFormSchema>;

export const advantageFormSchema = z.object({
  title: i18nTextSchema,
  items: z.array(advantageItemFormSchema).min(3, 'All 3 items are required'),
});
export type TAdvantageForm = z.infer<typeof advantageFormSchema>;
