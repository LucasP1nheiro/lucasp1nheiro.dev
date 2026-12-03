import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Container from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { BookmarksBrowser } from '@/components/bookmarks-browser';

export const metadata: Metadata = {
  title: 'Bookmarks',
  description: 'Links I found worth keeping.',
};

export default function BookmarksPage() {
  return (
    <Container>
      <main className="pt-12 md:pt-16">
        <Button asChild variant="ghost" size="sm" className="group -ml-3 pl-2 pr-3">
          <Link href="/">
            <ArrowLeft className="back-arrow" />
            Home
          </Link>
        </Button>

        <header className="enter mt-8 pb-8">
          <h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Bookmarks
          </h1>
          <p className="mt-3 text-muted-foreground">Links I found worth keeping.</p>
        </header>

        <div className="enter" style={{ '--enter-delay': '80ms' } as React.CSSProperties}>
          <BookmarksBrowser />
        </div>
      </main>
    </Container>
  );
}
