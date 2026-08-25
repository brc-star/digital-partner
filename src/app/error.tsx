'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section className="min-h-[70vh] flex items-center justify-center text-center">
      <Container>
        <div className="max-w-md mx-auto space-y-6">
          <h1 className="text-4xl font-bold text-brand-900">Something went wrong</h1>
          <p className="text-muted-foreground">
            We apologize for the inconvenience. An unexpected error occurred.
          </p>
          <Button variant="primary" onClick={() => reset()}>
            Try again
          </Button>
        </div>
      </Container>
    </Section>
  );
}
