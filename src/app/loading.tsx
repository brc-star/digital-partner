import { Skeleton } from '@/components/ui/skeleton';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

export default function Loading() {
  return (
    <Section>
      <Container>
        <div className="space-y-8">
          <Skeleton className="h-12 w-3/4 max-w-lg" />
          <Skeleton className="h-6 w-full max-w-2xl" />
          <Skeleton className="h-6 w-5/6 max-w-2xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
