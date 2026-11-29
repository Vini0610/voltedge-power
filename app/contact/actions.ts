'use server';

import { z } from 'zod';
import { client } from '@/sanity/lib/client';

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional().default(''),
  message: z.string().min(1, 'Message is required').max(2000, 'Message must be 2000 characters or less'),
  honeypot: z.string().optional().default(''),
});

type ContactInput = z.infer<typeof contactSchema>;

export async function submitContact(formData: FormData) {
  try {
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      message: formData.get('message'),
      honeypot: formData.get('honeypot'),
    };

    const validated = contactSchema.parse(data);

    // Honeypot check - if filled, pretend success but don't save
    if (validated.honeypot) {
      return { ok: true };
    }

    // Create client with write token
    const writeClient = client.withConfig({
      token: process.env.SANITY_API_WRITE_TOKEN,
      useCdn: false,
    });

    await writeClient.create({
      _type: 'contactSubmission',
      name: validated.name,
      email: validated.email,
      company: validated.company,
      message: validated.message,
      submittedAt: new Date().toISOString(),
      status: 'new',
      source: 'website',
    });

    return { ok: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { ok: false, error: error.issues[0].message };
    }
    return { ok: false, error: 'Failed to submit form. Please try again.' };
  }
}
