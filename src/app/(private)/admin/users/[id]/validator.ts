import { z } from 'zod';
export const userFormSchema = z.object({
  username: z.string().min(2).max(100),
  email: z.string().email(),
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  role: z.string(),
  is_active: z.boolean(),
});
export type TUserForm = z.infer<typeof userFormSchema>;
