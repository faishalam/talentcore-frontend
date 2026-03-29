import { z } from 'zod';

export const talentFormSchema = z.object({
  ign: z.string().min(2, 'IGN minimal 2 karakter').max(50),
  rank: z.string().optional(),
  kda: z.number().positive('KDA harus positif').optional(),
  winrate: z.number().min(0).max(100, 'Winrate maksimal 100').optional(),
  bio: z.string().max(500).optional(),
  is_active: z.boolean(),
});

export type TTalentForm = z.infer<typeof talentFormSchema>;
