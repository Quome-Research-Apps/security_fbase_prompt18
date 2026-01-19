'use server';

import { z } from 'zod';
import { routeIssue } from '@/ai/flows/route-issue-to-department';

const formSchema = z.object({
  description: z.string().min(10).max(500),
  location: z.string().min(5).max(100),
  photo: z.instanceof(File).optional(),
});

type State = {
  message: string;
  department: string;
  reason: string;
  error: string;
};

export async function handleReportIssue(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const validatedFields = formSchema.safeParse({
      description: formData.get('description'),
      location: formData.get('location'),
      photo: formData.get('photo'),
    });

    if (!validatedFields.success) {
      return {
        ...prevState,
        error: 'Invalid form data. Please check your inputs.',
      };
    }
    
    const { description, location, photo } = validatedFields.data;

    let photoDataUri: string | undefined;
    if (photo && photo.size > 0) {
      const buffer = await photo.arrayBuffer();
      const base64 = Buffer.from(buffer).toString('base64');
      photoDataUri = `data:${photo.type};base64,${base64}`;
    }

    const result = await routeIssue({ description, location, photoDataUri });

    if (!result || !result.department) {
       return {
        ...prevState,
        error: 'AI routing failed. Please try again later.',
      };
    }
    
    return {
      message: 'Thank you for your submission! Your report has been received and routed.',
      department: result.department,
      reason: result.reason,
      error: '',
    };
  } catch (e) {
    console.error(e);
    return {
      ...prevState,
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
