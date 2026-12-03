import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  /** Entrance delay. Sections enter after the hero, slightly staggered. */
  enterDelay?: number;
  /** Optional link shown on the right of the title, e.g. "All bookmarks". */
  action?: React.ReactNode;
}

export function Section({ id, title, children, className, enterDelay = 0, action }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      style={{ '--enter-delay': `${enterDelay}ms` } as React.CSSProperties}
      className={cn(
        'enter scroll-mt-8 py-10',
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id={`${id}-title`}
          className="font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl"
        >
          {title}
        </h2>
        {action}
      </div>
      <div className="mt-6 min-w-0">{children}</div>
    </section>
  );
}

/**
 * Empty state shaped like a list row: text on the left, "Soon" where the date would be.
 * Keeps the same rhythm as the populated sections. Not interactive, so no hover.
 */
export function ComingSoon({ children }: { children: React.ReactNode }) {
  return (
    <p className="-my-3 flex items-baseline gap-4 py-3">
      <span className="min-w-0 flex-1 text-muted-foreground">{children}</span>
      <span className="shrink-0 text-sm text-muted-foreground/60">Soon</span>
    </p>
  );
}

/**
 * A full-width list row. Hover motion lives in `.row` (globals.css);
 * the -mx/px pair lets the highlight bleed past the text column without shifting it.
 */
export const rowClass =
  'row group -mx-3 flex items-baseline gap-4 rounded-xl px-3 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export const linkClass =
  'text-foreground underline decoration-foreground/25 underline-offset-[3px] hover:decoration-foreground';
