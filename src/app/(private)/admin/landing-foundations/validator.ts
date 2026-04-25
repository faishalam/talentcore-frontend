import { z } from 'zod';

const i18nTextSchema = z
  .object({
    id: z.string().optional(),
    en: z.string().optional(),
    zh: z.string().optional(),
  })
  .refine((v) => !!(v.id?.trim() || v.en?.trim() || v.zh?.trim()), {
    message: 'At least one locale (id / en / zh) must be filled',
  });

/* ---------- Foundations ---------- */
export const coreValueFormSchema = z.object({
  title: i18nTextSchema,
  description: i18nTextSchema,
});
export type TCoreValueForm = z.infer<typeof coreValueFormSchema>;

export const foundationFormSchema = z.object({
  photo_url: z.string().url('Photo URL is invalid').or(z.literal('')).optional(),
  preview_url: z.string().optional(),
  description: i18nTextSchema,
  vision: i18nTextSchema,
  mission: i18nTextSchema,
  core_values: z.array(coreValueFormSchema).optional(),
});
export type TFoundationForm = z.infer<typeof foundationFormSchema>;

/* ---------- Quote Founders ---------- */
export const quoteFounderFormSchema = z.object({
  photo_url: z.string().url('Photo URL is invalid').or(z.literal('')).optional(),
  preview_url: z.string().optional(),
  founder_name: i18nTextSchema,
  quote: i18nTextSchema,
});
export type TQuoteFounderForm = z.infer<typeof quoteFounderFormSchema>;
