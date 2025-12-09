import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function FooterCard() {
  return (
    <Card className="w-full max-w-sm bg-card/80">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Project Details</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground space-y-2">
        <div>
          <span className="font-semibold text-foreground">Full Name:</span> Lada Kovshun
        </div>
        <div>
          <span className="font-semibold text-foreground">Group Number:</span> 408
        </div>
        <Separator />
        <div>
          <span className="font-semibold text-foreground">Variant Number:</span> 10
        </div>
        <div>
          <span className="font-semibold text-foreground">Variant Content:</span> Comments to articles
        </div>
      </CardContent>
    </Card>
  );
}
