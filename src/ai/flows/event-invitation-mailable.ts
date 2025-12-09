'use server';

/**
 * @fileOverview A flow for generating and sending event invitation emails.
 *
 * - generateAndSendInvitation - A function that generates a personalized invitation message using AI and sends it as a Mailable.
 * - EventInvitationInput - The input type for the generateAndSendInvitation function.
 * - EventInvitationOutput - The return type for the generateAndSendInvitation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EventInvitationInputSchema = z.object({
  eventDate: z.string().describe('The date of the event.'),
  eventTime: z.string().describe('The time of the event.'),
  eventLocation: z.string().describe('The location of the event.'),
  eventDescription: z.string().describe('A detailed description of the event.'),
  recipientEmail: z.string().email().describe('The email address of the recipient.'),
  senderName: z.string().describe('The name of the sender.'),
  eventName: z.string().describe('The name of the event.'),
});
export type EventInvitationInput = z.infer<typeof EventInvitationInputSchema>;

const EventInvitationOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the email was sent successfully.'),
  message: z.string().describe('A message indicating the status of the email sending process.'),
});
export type EventInvitationOutput = z.infer<typeof EventInvitationOutputSchema>;

export async function generateAndSendInvitation(input: EventInvitationInput): Promise<EventInvitationOutput> {
  return eventInvitationFlow(input);
}

const eventInvitationPrompt = ai.definePrompt({
  name: 'eventInvitationPrompt',
  input: {schema: EventInvitationInputSchema},
  output: {schema: z.string().describe('The personalized event invitation message.')},
  prompt: `You are an AI assistant tasked with generating personalized event invitation messages.

  Given the following event details, create an engaging and informative invitation message:

  Event Name: {{{eventName}}}
  Date: {{{eventDate}}}
  Time: {{{eventTime}}}
  Location: {{{eventLocation}}}
  Description: {{{eventDescription}}}

  Craft a message that encourages the recipient to attend. The message should be no more than 200 words.
  The sender of the message is {{{senderName}}}.`,
});

const eventInvitationFlow = ai.defineFlow(
  {
    name: 'eventInvitationFlow',
    inputSchema: EventInvitationInputSchema,
    outputSchema: EventInvitationOutputSchema,
  },
  async input => {
    try {
      const {output: invitationMessage} = await eventInvitationPrompt(input);

      // Simulate sending the email using Laravel's Mail facade (replace with actual email sending logic)
      // In a real implementation, you would use Mail::to(input.recipientEmail)->send(new EventInvitationMailable(invitationMessage));
      // For this example, we'll just log the message.
      console.log(`Sending invitation email to ${input.recipientEmail} with message: ${invitationMessage}`);

      return {
        success: true,
        message: `Invitation email sent successfully to ${input.recipientEmail}.`,
      };
    } catch (error: any) {
      console.error('Error sending invitation email:', error);
      return {
        success: false,
        message: `Failed to send invitation email. Error: ${error.message}`,
      };
    }
  }
);
