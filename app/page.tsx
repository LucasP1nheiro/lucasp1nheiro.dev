import Container from '@/components/ui/container';
import { Mail } from 'lucide-react';
import Github from '@/components/icons/github';
import Linkedin from '@/components/icons/linkedin';
import X from '@/components/icons/x';
import { BookmarksSection, ProjectsSection, WritingSection } from '@/components/sections';

const EMAIL = 'lucasp1nheirodeveloper@gmail.com';

const socialLinks = [
  { href: 'https://github.com/LucasP1nheiro', icon: <Github />, name: 'GitHub' },
  {
    href: 'https://www.linkedin.com/in/lucas-pinheiro-da-silva/',
    icon: <Linkedin />,
    name: 'LinkedIn',
  },
  { href: 'https://x.com/p1nheirodev', icon: <X />, name: 'X (Twitter)' },
  { href: `mailto:${EMAIL}`, icon: <Mail />, name: 'Email' },
];

export default function Home() {
  return (
    <Container>
      <main>
        <section className="pb-6 pt-16 md:pt-24">
          <h1 className="enter font-serif text-5xl leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl">
            Hey, I&apos;m Lucas.
          </h1>
          <p
            className="enter mt-4 text-muted-foreground text-pretty"
            style={{ '--enter-delay': '60ms' } as React.CSSProperties}
          >
            Software engineer from Brazil, currently at{' '}
            <a
              href="https://www.intranetmall.com.br"
              target="_blank"
              rel="noreferrer"
              className="rounded-sm text-primary underline decoration-primary/30 underline-offset-[3px] hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Intranet Mall
            </a>
            . Lately I&apos;m drawn to distributed systems and databases. Here I document what I learn
            along the way.
          </p>
        </section>

        <WritingSection />
        <BookmarksSection />
        <ProjectsSection />
      </main>

      <footer className="flex items-center justify-between border-t border-border pt-8 text-sm text-muted-foreground">
        <span className="tabular-nums">© {new Date().getFullYear()} Lucas Pinheiro</span>
        <ul className="-mr-2 flex items-center">
          {socialLinks.map((item) => (
            <li key={item.name}>
              {/* Small icon, 32px hit area. */}
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={item.name}
                title={item.name}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-transform duration-150 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-3.5"
              >
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </Container>
  );
}
