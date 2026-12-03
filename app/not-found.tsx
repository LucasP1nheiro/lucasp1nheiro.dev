import Link from 'next/link';
import Container from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <Container>
      <main className="py-24 text-center">
        <h1 className="font-serif text-7xl text-foreground tabular-nums">404</h1>
        <p className="mt-3 text-muted-foreground">This page doesn&apos;t exist.</p>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/">Go home</Link>
        </Button>
      </main>
    </Container>
  );
}
