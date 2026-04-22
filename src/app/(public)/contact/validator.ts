import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().min(1, 'Email is required').email('Email is invalid'),
  message: z.string().min(1, 'Message is required'),
});
export type TContactForm = z.infer<typeof contactFormSchema>;

export type TInquiryForm = TContactForm;
