import { z } from 'zod';
export const programFormSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().optional(),
  level: z.number().optional(),
  is_active: z.boolean(),
});
export type TProgramForm = z.infer<typeof programFormSchema>;
