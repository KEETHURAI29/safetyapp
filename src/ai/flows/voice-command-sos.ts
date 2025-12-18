'use server';

/**
 * @fileOverview This file defines a Genkit flow for activating the SOS feature using a custom voice command.
 *
 * It includes:
 * - `activateSosWithVoiceCommand`: An exported function to initiate the voice command SOS activation.
 * - `VoiceCommandSosInput`: The input type for the `activateSosWithVoiceCommand` function.
 * - `VoiceCommandSosOutput`: The output type for the `activateSosWithVoiceCommand` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceCommandSosInputSchema = z.object({
  voiceCommand: z
    .string()
    .describe('The custom voice command to activate the SOS feature.'),
});
export type VoiceCommandSosInput = z.infer<typeof VoiceCommandSosInputSchema>;

const VoiceCommandSosOutputSchema = z.object({
  sosActivated: z
    .boolean()
    .describe('Indicates whether the SOS feature was successfully activated.'),
  message: z.string().describe('A message indicating the status of the SOS activation.'),
});
export type VoiceCommandSosOutput = z.infer<typeof VoiceCommandSosOutputSchema>;

export async function activateSosWithVoiceCommand(
  input: VoiceCommandSosInput
): Promise<VoiceCommandSosOutput> {
  return voiceCommandSosFlow(input);
}

const voiceCommandSosPrompt = ai.definePrompt({
  name: 'voiceCommandSosPrompt',
  input: {schema: VoiceCommandSosInputSchema},
  output: {schema: VoiceCommandSosOutputSchema},
  prompt: `You are an AI assistant that helps activate the SOS feature based on voice command.

  The user will provide a voice command. Your task is to determine if the voice command is valid and activate the SOS feature accordingly.

  Voice Command: {{{voiceCommand}}}

  If the voice command is valid, respond with sosActivated: true and a success message. Otherwise, respond with sosActivated: false and an appropriate error message.
  The message should be concise and informative.
  `,
});

const voiceCommandSosFlow = ai.defineFlow(
  {
    name: 'voiceCommandSosFlow',
    inputSchema: VoiceCommandSosInputSchema,
    outputSchema: VoiceCommandSosOutputSchema,
  },
  async input => {
    const {output} = await voiceCommandSosPrompt(input);
    return output!;
  }
);
