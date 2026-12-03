import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Container from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { posts } from '@/content/writing';
import { formatDate } from '@/lib/utils';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) notFound();

  const { Content } = post;

  return (
    <Container>
      <main className="pt-12 md:pt-16">
        {/* Optical alignment: -ml-3 lines the arrow up with the text column. */}
        <Button asChild variant="ghost" size="sm" className="group -ml-3 pl-2 pr-3">
          <Link href="/#writing">
            <ArrowLeft className="back-arrow" />
            Writing
          </Link>
        </Button>

        <header className="enter mt-8 border-b border-border pb-8">
          <h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground text-balance sm:text-5xl">
            {post.title}
          </h1>
          <time
            dateTime={post.date}
            className="mt-3 block text-sm text-muted-foreground tabular-nums"
          >
            {formatDate(post.date)}
          </time>
        </header>

        <article
          style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          className="enter prose max-w-none py-8 prose-headings:font-medium prose-a:underline-offset-[3px] prose-img:rounded-xl">
          <Content />
        </article>
      </main>
    </Container>
  );
}
