import { z } from 'zod';
export const jobPostFormSchema = z.object({
  title: z.string().min(2).max(100),
  description: z.string().min(1),
  requirements: z.string().optional(),
  location: z.string().optional(),
  type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
  is_active: z.boolean(),
});
export type TJobPostForm = z.infer<typeof jobPostFormSchema>;
