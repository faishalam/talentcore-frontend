import { z } from 'zod';

export const teamFormSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(100),
  description: z.string().max(500).optional(),
  logo_url: z.string().url('URL logo tidak valid').optional().or(z.literal('')),
  game_id: z.number().positive('Game harus dipilih'),
  is_active: z.boolean(),
});

export type TTeamForm = z.infer<typeof teamFormSchema>;

export const teamMemberFormSchema = z.object({
  talent_id: z.number().positive('Talent harus dipilih'),
  team_id: z.number().positive('Team harus dipilih'),
  role: z.string().optional(),
  joined_at: z.string().optional(),
});
export type TTeamMemberForm = z.infer<typeof teamMemberFormSchema>;
