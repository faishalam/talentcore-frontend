import { z } from 'zod';

export const faqFormSchema = z.object({
  question: z
    .string({ message: 'Question is required' })
    .min(5, 'Question must be at least 5 characters'),
  answer: z.string({ message: 'Answer is required' }).min(5, 'Answer must be at least 5 characters'),
  is_show: z.boolean({ message: 'Visibility status is required' }),
});

export const faqShownSchema = z.object({
  is_show: z.boolean({ message: 'Status is required' }),
});

export type TFaqChangeShowForm = z.infer<typeof faqShownSchema>;
export type TFaqForm = z.infer<typeof faqFormSchema>;
