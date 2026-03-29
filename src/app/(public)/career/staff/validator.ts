import { z } from 'zod';
export const staffApplicationSchema = z.object({
  full_name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(8, 'Nomor telepon minimal 8 digit'),
  position: z.string().min(2, 'Posisi harus diisi'),
  resume_url: z.string().url('URL resume tidak valid').optional().or(z.literal('')),
  message: z.string().max(1000).optional(),
});
export type TStaffApplicationForm = z.infer<typeof staffApplicationSchema>;
