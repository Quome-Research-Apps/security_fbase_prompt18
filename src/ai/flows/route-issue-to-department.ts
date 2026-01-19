'use server';
/**
 * @fileOverview Routes a reported civic issue to the appropriate city department.
 *
 * - routeIssue - A function that takes issue details and returns the recommended department.
 * - RouteIssueInput - The input type for the routeIssue function.
 * - RouteIssueOutput - The return type for the routeIssue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteIssueInputSchema = z.object({
  description: z.string().describe('Detailed description of the reported issue.'),
  location: z.string().describe('The location of the reported issue.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      'A photo of the issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected description
    ),
});

export type RouteIssueInput = z.infer<typeof RouteIssueInputSchema>;

const RouteIssueOutputSchema = z.object({
  department: z.string().describe('The name of the city department to route the issue to.'),
  reason: z.string().describe('The reason why the issue was routed to this department.'),
});

export type RouteIssueOutput = z.infer<typeof RouteIssueOutputSchema>;

export async function routeIssue(input: RouteIssueInput): Promise<RouteIssueOutput> {
  return routeIssueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routeIssuePrompt',
  input: {schema: RouteIssueInputSchema},
  output: {schema: RouteIssueOutputSchema},
  prompt: `You are an AI assistant helping to route civic issues to the correct city department.

  Based on the issue description and location, determine the most appropriate department to handle the issue.

  Description: {{{description}}}
  Location: {{{location}}}
  {{#if photoDataUri}}Photo: {{media url=photoDataUri}}{{/if}}

  Return the department name and a brief reason for your choice.
  Format your response as a JSON object conforming to RouteIssueOutputSchema.  The 'reason' field should be a concise explanation.
  Consider departments such as: Public Works, Transportation, Sanitation, Parks and Recreation, or other relevant departments for a city. Pick the most appropriate one.
  `, // Added conditional for photoDataUri
});

const routeIssueFlow = ai.defineFlow(
  {
    name: 'routeIssueFlow',
    inputSchema: RouteIssueInputSchema,
    outputSchema: RouteIssueOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
