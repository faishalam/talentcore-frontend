import { z } from 'zod';

const numberFromInput = z
  .union([z.string(), z.number(), z.null(), z.undefined()])
  .transform((val) => {
    if (val === null || val === undefined || val === '') return undefined;
    const parsed = typeof val === 'number' ? val : Number(val);
    return Number.isFinite(parsed) ? parsed : undefined;
  });

export const officeFormSchema = z.object({
  name: z
    .string({ message: 'Office name is required' })
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be at most 100 characters'),
  city: z
    .string({ message: 'City is required' })
    .min(2, 'City must be at least 2 characters')
    .max(100, 'City must be at most 100 characters'),
  address: z.string().max(500, 'Address must be at most 500 characters').optional().or(z.literal('')),
  phone: z.string().max(50, 'Phone must be at most 50 characters').optional().or(z.literal('')),
  email: z
    .union([z.literal(''), z.string().email('Invalid email format')])
    .optional(),
  description: z
    .string({ message: 'Description is required' })
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description must be at most 1000 characters'),
  lat: numberFromInput.optional(),
  lng: numberFromInput.optional(),
  order: numberFromInput.refine((v) => v !== undefined && v >= 0, {
    message: 'Order is required (number >= 0)',
  }),
  is_head_office: z.boolean({ message: 'Head office status is required' }),
  is_future_plan: z.boolean({ message: 'Future plan status is required' }),
  is_active: z.boolean({ message: 'Active status is required' }),
});

export type TOfficeForm = z.infer<typeof officeFormSchema>;
export type TOfficeFormInput = z.input<typeof officeFormSchema>;
