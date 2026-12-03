import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Container from './ui/container';
import { ThemeToggle } from './theme-toggle';
import Link from 'next/link';

export const Header = () => {
  return (
    <Container>
      <header className="flex items-center justify-between gap-4">
        <Link
          href={'/'}
          className="flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <Avatar className="size-10">
            <AvatarImage src={'/me.png'} alt="" className="object-cover" />
            <AvatarFallback>LP</AvatarFallback>
          </Avatar>
          <div className="leading-tight">
            <p className="text-sm font-medium text-foreground">Lucas Pinheiro</p>
            <p className="text-sm text-muted-foreground">Software Engineer</p>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {[
            { label: 'writing', href: '/#writing' },
            { label: 'bookmarks', href: '/bookmarks' },
            { label: 'projects', href: '/#projects' },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="hidden rounded-lg px-2.5 py-1.5 text-sm capitalize text-muted-foreground transition-transform duration-150 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 sm:block"
            >
              {label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </header>
    </Container>
  );
};
