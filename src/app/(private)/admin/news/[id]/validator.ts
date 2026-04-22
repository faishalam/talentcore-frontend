import { z } from 'zod';

export const newsFormSchema = z.object({
  title: z.string({ message: 'Title is required' }).min(1, 'Title is required'),
  type: z.string({ message: 'Type is required' }).min(1, 'Type is required'),
  content: z.string({ message: 'Content is required' }).min(1, 'Content is required'),
  description: z.string({ message: 'Description is required' }).min(1, 'Description is required'),
  thumbnail_url: z.string({ message: 'Thumbnail is required' }).url('Invalid thumbnail URL'),
});
export type TNewsForm = z.infer<typeof newsFormSchema>;
