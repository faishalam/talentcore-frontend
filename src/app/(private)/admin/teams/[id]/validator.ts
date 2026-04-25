import { z } from 'zod';

export const teamMemberSchema = z.object({
  talent_id: z.string({ message: 'Talent is required' }).min(1, 'Talent is required'),
  game_id: z.string({ message: 'Game is required' }).min(1, 'Game is required'),
  game_role_id: z.string({ message: 'Role is required' }).min(1, 'Role is required'),
  talent_name: z.string({ message: 'Talent name is required' }).min(1, 'Talent name is required'),
  game_name: z.string({ message: 'Game name is required' }).min(1, 'Game name is required'),
  game_role_name: z.string({ message: 'Role name is required' }).min(1, 'Role name is required'),
});

export type TTeamMember = z.infer<typeof teamMemberSchema>;

export const teamFormSchema = z.object({
  name: z.string({ message: 'Team name is required' }),
  description: z.string({ message: 'Team description is required' }),
  logo_url: z.string({ message: 'Logo URL is required' }).url('Invalid logo URL'),
  preview_url: z.string().optional(),
  team_members: z.array(teamMemberSchema),
  is_active: z.boolean(),
});

export type TTeamForm = z.infer<typeof teamFormSchema>;
