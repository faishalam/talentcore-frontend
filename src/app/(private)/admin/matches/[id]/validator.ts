import { z } from 'zod';

export const matchFormSchema = z
  .object({
    title: z.string({ message: 'Title is required' }),
    team_id: z.string({ message: 'Team is required' }).uuid('Team is required'),
    game_id: z.string({ message: 'Game is required' }).uuid('Game is required'),
    match_date: z
      .string({ message: 'Match date is required' })
      .min(1, 'Match date is required'),
    opponent: z.string({ message: 'Opponent is required' }).min(1, 'Opponent is required').max(100),
    status: z.enum(['upcoming', 'live', 'past'], { message: 'Status is required' }),
    score_us: z.number().int().min(0).nullable(),
    score_opponent: z.number().int().min(0).nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.status === 'live') {
      if (data.score_us == null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['score_us'],
          message: 'Team score is required when match is live',
        });
      }
      if (data.score_opponent == null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['score_opponent'],
          message: 'Opponent score is required when match is live',
        });
      }
    }
  });

export type TMatchForm = z.infer<typeof matchFormSchema>;
