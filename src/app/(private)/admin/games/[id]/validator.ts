import { z } from 'zod';
export const gameFormSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().optional(),
  logo_url: z.string().optional(),
  is_active: z.boolean(),
});
export type TGameForm = z.infer<typeof gameFormSchema>;

export const gameRoleFormSchema = z.object({
  name: z.string().min(2).max(100),
  game_id: z.number().positive(),
});
export type TGameRoleForm = z.infer<typeof gameRoleFormSchema>;
