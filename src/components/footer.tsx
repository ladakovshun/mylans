import FooterCard from './footer-card';

export default function Footer() {
  return (
    <footer className="border-t mt-16 bg-background/80">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col justify-between">
                <div>
                    <h3 className="font-headline text-2xl font-bold">Article Echo</h3>
                    <p className="text-muted-foreground mt-2 max-w-md">
                        Fostering discussion and engagement through thoughtful commentary.
                    </p>
                </div>
                <p className="text-sm text-muted-foreground mt-8">
                    © {new Date().getFullYear()} Article Echo. All Rights Reserved.
                </p>
            </div>
          <div className="flex justify-start md:justify-end">
            <FooterCard />
          </div>
        </div>
      </div>
    </footer>
  );
}
