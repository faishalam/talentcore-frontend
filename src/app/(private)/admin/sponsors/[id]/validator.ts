import { z } from 'zod';
export const sponsorFormSchema = z.object({
  name: z.string().min(2).max(100),
  logo_url: z.string().optional(),
  website_url: z.string().optional(),
  type: z.string().optional(),
  is_active: z.boolean(),
});
export type TSponsorForm = z.infer<typeof sponsorFormSchema>;
