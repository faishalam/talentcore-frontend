import { z } from 'zod';
export const achievementFormSchema = z.object({
  title: z.string().min(2).max(100),
  description: z.string().optional(),
  date: z.string().optional(),
  image_url: z.string().optional(),
  is_active: z.boolean(),
});
export type TAchievementForm = z.infer<typeof achievementFormSchema>;
