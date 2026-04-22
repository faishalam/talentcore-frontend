import { z } from 'zod';

export const applicationFormTalentSchema = z.object({
  type: z.string({ message: 'Tipe aplikasi harus diisi' }),
  game_id: z.string({ message: 'Game harus diisi' }),
  role_id: z.string({ message: 'Role harus diisi' }),
  fullname: z.string({ message: 'Nama lengkap harus diisi' }),
  email: z.string({ message: 'Email harus diisi' }).email({ message: 'Email tidak valid' }),
  phone: z.string({ message: 'Nomor telepon harus diisi' }),
  ign: z.string({ message: 'IGN harus diisi' }),
  rank: z.string({ message: 'Rank harus diisi' }),
  experience: z.string({ message: 'Pengalaman bermain harus diisi' }),
});

export const applicationFormStaffSchema = z.object({
  type: z.string({ message: 'Tipe aplikasi harus diisi' }),
  fullname: z.string({ message: 'Nama lengkap harus diisi' }),
  email: z.string({ message: 'Email harus diisi' }).email({ message: 'Email tidak valid' }),
  phone: z.string({ message: 'Nomor telepon harus diisi' }),
  experience: z.string({ message: 'Pengalaman bekerja harus diisi' }),
  cv_url: z
    .string({ message: 'CV harus diisi' })
    .url({ message: 'CV harus berupa URL yang valid' }),
});

export const applicationFormSchema = z.discriminatedUnion('type', [
  applicationFormTalentSchema,
  applicationFormStaffSchema,
]);

export type TApplicationForm = z.infer<typeof applicationFormSchema>;
