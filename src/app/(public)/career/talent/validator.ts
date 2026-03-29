import { z } from 'zod';
export const talentApplicationSchema = z.object({
  full_name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(8, 'Nomor telepon minimal 8 digit'),
  game_id: z.number().positive('Game harus dipilih'),
  ign: z.string().min(2, 'IGN minimal 2 karakter'),
  rank: z.string().optional(),
  message: z.string().max(1000).optional(),
});
export type TTalentApplicationForm = z.infer<typeof talentApplicationSchema>;

export type TApplicationForm = TTalentApplicationForm;
