import { z } from 'zod';

export const userCreateFormSchema = z.object({
  username: z
    .string({ message: 'Username is required' })
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters'),
  email: z.string({ message: 'Email is required' }).email('Invalid email format'),
  password: z
    .string({ message: 'Password is required' })
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password must be at most 100 characters'),
  role: z.enum(['admin', 'editor'], { message: 'Role is required' }),
});

export const userUpdateFormSchema = z.object({
  username: z
    .string({ message: 'Username is required' })
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters'),
  email: z.string({ message: 'Email is required' }).email('Invalid email format'),
  password: z
    .string()
    .optional()
    .refine((val) => !val || val.length >= 6, {
      message: 'Password must be at least 6 characters (or leave blank)',
    }),
  role: z.enum(['admin', 'editor'], { message: 'Role is required' }),
});

export type TUserCreateForm = z.infer<typeof userCreateFormSchema>;
export type TUserUpdateForm = z.infer<typeof userUpdateFormSchema>;
