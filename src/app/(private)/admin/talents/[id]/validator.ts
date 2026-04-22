import { z } from 'zod';

const achievementSchema = z.object({
  title: z
    .string({ message: 'Achievement title is required' })
    .min(1, 'Achievement title is required'),
  description: z
    .string({ message: 'Achievement description is required' })
    .min(1, 'Achievement description is required'),
});

export const talentFormSchema = z.object({
  fullname: z.string({ message: 'Full name is required' }).min(1, 'Full name is required'),
  ign: z.string({ message: 'IGN is required' }).min(2, 'IGN must be at least 2 characters'),
  rank: z.string({ message: 'Rank is required' }),
  kda: z.string({ message: 'KDA is required' }),
  winrate: z.string({ message: 'Winrate is required' }),
  total_match: z
    .number({ message: 'Total match is required' })
    .int('Total match must be an integer')
    .min(0, 'Total match must be at least 0'),
  photo_url: z.string({ message: 'Photo URL is required' }).url('Invalid photo URL'),
  bio: z.string({ message: 'Bio is required' }),
});

export type TTalentForm = z.infer<typeof talentFormSchema>;
