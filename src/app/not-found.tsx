import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

export default function NotFound() {
  return (
    <Section className="min-h-[70vh] flex items-center justify-center text-center">
      <Container>
        <div className="max-w-md mx-auto space-y-6">
          <h1 className="text-6xl font-bold text-brand-900">404</h1>
          <h2 className="text-2xl font-semibold">Page Not Found</h2>
          <p className="text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link href="/">
            <Button variant="primary">Return Home</Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
