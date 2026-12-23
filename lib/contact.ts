import { z } from 'zod';

export const contactSchema=z.object({
  name:z.string().trim().min(2).max(100),
  email:z.email().max(254),
  organisation:z.string().trim().max(150),
  category:z.enum(['','ai','software','transformation','data','other']),
  message:z.string().trim().min(10).max(4000),
  website:z.string().max(300),
  submission:z.uuid(),
}).strict();
export type ContactInput=z.infer<typeof contactSchema>;
