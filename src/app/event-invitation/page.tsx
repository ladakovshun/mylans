import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import { EventInvitationForm } from './_components/event-invitation-form';

export default function EventInvitationPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex justify-center">
      <div className="w-full max-w-2xl">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Mail className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="font-headline text-2xl">AI Event Invitation</CardTitle>
                <CardDescription>Generate and send a personalized event invitation using AI.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <EventInvitationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
