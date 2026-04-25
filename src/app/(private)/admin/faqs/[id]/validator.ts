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

export const faqFormSchema = z.object({
  question: i18nTextSchema,
  answer: i18nTextSchema,
  is_show: z.boolean({ message: 'Visibility status is required' }),
});

export const faqShownSchema = z.object({
  is_show: z.boolean({ message: 'Status is required' }),
});

export type TFaqChangeShowForm = z.infer<typeof faqShownSchema>;
export type TFaqForm = z.infer<typeof faqFormSchema>;
