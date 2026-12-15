import { z } from 'zod';

const phone = z
  .string()
  .transform((v) => v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''))
  .refine((v) => /^[2-9]\d{9}$/.test(v), 'Enter a 10-digit US phone number.');

export const zip = z.string().trim().regex(/^\d{5}$/, 'Enter a 5-digit ZIP code.');

export const attributionSchema = z
  .object({
    utm_source: z.string().max(200).optional(), utm_medium: z.string().max(200).optional(), utm_campaign: z.string().max(200).optional(),
    utm_content: z.string().max(200).optional(), utm_term: z.string().max(200).optional(), fbclid: z.string().max(500).optional(),
    gclid: z.string().max(500).optional(), landing_page: z.string().max(500).optional(), referrer: z.string().max(500).optional(),
    fbp: z.string().max(200).optional(), fbc: z.string().max(500).optional(),
  })
  .partial()
  .default({});

export const propertySchema = z.object({
  zip: zip.refine((v) => /^6[0-2]\d{3}$/.test(v), 'We serve Chicago and surrounding Illinois suburbs.'),
  address: z.string().trim().min(6, 'Enter the property street address.').max(200),
  waterSource: z.enum(['city', 'well', 'unknown'], { message: 'Select your water source.' }),
  bathrooms: z.string().min(1, 'Select a number.').max(10),
  existingEquipment: z.string().min(1, 'Select one.').max(100),
  concerns: z.array(z.string().max(60)).min(1, 'Choose at least one.').max(10),
});

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, 'Enter your first name.').max(80),
  lastName: z.string().trim().min(1, 'Enter your last name.').max(80),
  phone,
  email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(200),
  smsConsent: z.boolean().default(false),
});

export const bookingSchema = z.object({
  property: propertySchema,
  contact: contactSchema,
  slot: z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), time: z.string().regex(/^\d{2}:\d{2}$/) }),
  quiz: z.record(z.unknown()).nullable().optional(),
  attribution: attributionSchema,
  eventId: z.string().max(100).optional(),
  website: z.string().max(0).optional(), // honeypot — must stay empty
});

export const leadSchema = z.object({
  kind: z.enum(['contact', 'quiz']),
  name: z.string().trim().max(160).optional(),
  email: z.string().trim().toLowerCase().email().max(200).optional(),
  phone: z.string().max(30).optional(),
  zip: z.string().max(10).optional(),
  message: z.string().trim().max(4000).optional(),
  quiz: z.record(z.unknown()).optional(),
  attribution: attributionSchema,
  eventId: z.string().max(100).optional(),
  website: z.string().max(0).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
