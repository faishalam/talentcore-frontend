import { z } from 'zod';

export const applicationFormSchema = z
  .object({
    type: z.enum(['talent', 'staff']),
    fullname: z.string().min(1, { message: 'Fullname wajib diisi' }),
    email: z.string().email({ message: 'Email tidak valid' }),
    phone: z.string().min(1, { message: 'Nomor telepon wajib diisi' }),
    experience: z.string().min(1, { message: 'Pengalaman wajib diisi' }),
    cv_url: z.string().min(1, { message: 'CV wajib diisi' }),
    game_id: z.string().optional(),
    role_id: z.string().optional(),
    ign: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'talent') {
      if (!data.game_id)
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Game wajib diisi',
          path: ['game_id'],
        });
      if (!data.role_id)
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Role wajib diisi',
          path: ['role_id'],
        });
      if (!data.ign)
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'IGN wajib diisi', path: ['ign'] });
    }
  });

export type TApplicationForm = z.infer<typeof applicationFormSchema>;
