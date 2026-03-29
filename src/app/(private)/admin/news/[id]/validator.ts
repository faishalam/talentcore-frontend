import { z } from 'zod';
export const newsFormSchema = z.object({
  title: z.string().min(2).max(100),
  slug: z.string().min(2).max(200),
  content: z.string().min(1),
  thumbnail_url: z.string().optional(),
  category: z.string().optional(),
  is_published: z.boolean(),
});
export type TNewsForm = z.infer<typeof newsFormSchema>;
