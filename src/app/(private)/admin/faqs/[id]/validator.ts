import { z } from 'zod';
export const faqFormSchema = z.object({
  question: z.string().min(2).max(500),
  answer: z.string().min(1),
  order: z.number().optional(),
  is_active: z.boolean(),
});
export type TFaqForm = z.infer<typeof faqFormSchema>;
