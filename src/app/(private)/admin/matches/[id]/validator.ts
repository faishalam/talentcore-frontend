import { z } from 'zod';
export const matchFormSchema = z.object({
  title: z.string().min(2).max(100),
  date: z.string(),
  location: z.string().optional(),
  team_a_id: z.number(),
  team_b_id: z.number(),
  score_a: z.number().optional(),
  score_b: z.number().optional(),
  status: z.enum(['scheduled', 'ongoing', 'completed', 'cancelled']),
});
export type TMatchForm = z.infer<typeof matchFormSchema>;
