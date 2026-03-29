import { z } from 'zod';
export const officeFormSchema = z.object({
  name: z.string().min(2).max(100),
  address: z.string().min(1),
  city: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  is_active: z.boolean(),
});
export type TOfficeForm = z.infer<typeof officeFormSchema>;
