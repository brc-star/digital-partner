'use server';

import { prisma } from '@/lib/prisma';
import { contactSchema } from '@/lib/validators';
import { sendContactNotification } from '@/lib/email';

interface ContactActionState {
  success?: boolean;
  error?: string;
  message?: string;
  details?: Record<string, string[]>;
}

export async function submitContact(prevState: ContactActionState | null, formData: FormData): Promise<ContactActionState> {
  try {
    const rawData = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone') || undefined,
      company: formData.get('company') || undefined,
      type: formData.get('type') || 'GENERAL',
      budget: formData.get('budget') || undefined,
      serviceInterest: formData.get('serviceInterest') || undefined,
      message: formData.get('message'),
    };

    const validatedData = contactSchema.safeParse(rawData);

    if (!validatedData.success) {
      return {
        success: false,
        error: 'Please check your inputs and try again.',
        details: validatedData.error.flatten().fieldErrors,
      };
    }

    await prisma.contactEnquiry.create({
      data: validatedData.data,
    });

    // Send email notification (non-blocking — form submission succeeds even if email fails)
    try {
      await sendContactNotification(validatedData.data);
    } catch (emailError) {
      console.error('Email notification failed, but enquiry was saved:', emailError);
    }

    return {
      success: true,
      message: "Thank you for reaching out! We'll get back to you shortly.",
    };
  } catch (error) {
    console.error('Contact submission error:', error);
    return {
      success: false,
      error: 'Something went wrong. Please try again later.',
    };
  }
}
