import { z } from 'zod';

export const gameRoleInlineSchema = z.object({
  name: z.string({ message: 'Role name is required' }).min(1, 'Role name is required'),
  description: z
    .string({ message: 'Role description is required' })
    .min(1, 'Role description is required'),
});
export type TGameRoleInline = z.infer<typeof gameRoleInlineSchema>;

export const gameFormSchema = z.object({
  name: z.string({ message: 'Game name is required' }),
  photo_url: z.string({ message: 'Photo is required' }).url('Invalid photo URL'),
  description: z.string({ message: 'Description is required' }),
  game_roles: z.array(gameRoleInlineSchema).optional(),
});
export type TGameForm = z.infer<typeof gameFormSchema>;
