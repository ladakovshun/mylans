'use server';

import { generateAndSendInvitation, type EventInvitationInput, type EventInvitationOutput } from '@/ai/flows/event-invitation-mailable';

export async function handleGenerateInvite(input: EventInvitationInput): Promise<EventInvitationOutput> {
  try {
    const result = await generateAndSendInvitation(input);
    return result;
  } catch (error) {
    console.error('An unexpected error occurred:', error);
    return {
      success: false,
      message: 'An unexpected server error occurred. Please try again later.',
    };
  }
}
