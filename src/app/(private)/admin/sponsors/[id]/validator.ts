import { z } from 'zod';

export const sponsorFormSchema = z.object({
  name: z.string().min(1, 'Sponsor name is required'),
  logo_url: z.string().min(1, 'Logo URL is required').url('Invalid URL format'),
  website_url: z.string().min(1, 'Website URL is required').url('Invalid URL format'),
  type: z.string().optional(),
});

export type TSponsorForm = z.infer<typeof sponsorFormSchema>;
