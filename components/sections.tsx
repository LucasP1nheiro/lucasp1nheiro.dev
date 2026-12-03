import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { sortedPosts } from '@/content/writing';
import { sortedBookmarks } from '@/content/bookmarks';
import { BookmarkRow } from './bookmark-row';
import { projects } from '@/content/projects';
import { ComingSoon, Section, rowClass } from './section';
import { formatDate } from '@/lib/utils';

export function WritingSection() {
  return (
    <Section id="writing" title="Writing" enterDelay={100}>
      {sortedPosts.length === 0 ? (
        <ComingSoon>First post in progress</ComingSoon>
      ) : (
        <ul className="-my-3">
          {sortedPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/writing/${post.slug}`} className={rowClass}>
                <span className="min-w-0 flex-1 truncate text-foreground">{post.title}</span>
                {/* Tabular numbers keep the dates aligned in a column. */}
                <time
                  dateTime={post.date}
                  className="shrink-0 text-sm text-muted-foreground tabular-nums"
                >
                  {formatDate(post.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

const HOME_BOOKMARKS = 4;

export function BookmarksSection() {
  return (
    <Section
      id="bookmarks"
      title="Bookmarks"
      enterDelay={140}
      action={
        sortedBookmarks.length > 0 && (
          <Link
            href="/bookmarks"
            className="group -mr-1 flex items-center gap-1 rounded-md px-1 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View all
            <span className="tabular-nums text-muted-foreground/60">{sortedBookmarks.length}</span>
            <ArrowRight className="forward-arrow size-3.5" aria-hidden />
          </Link>
        )
      }
    >
      {sortedBookmarks.length === 0 ? (
        <ComingSoon>First links in progress</ComingSoon>
      ) : (
        <ul className="-my-3">
          {sortedBookmarks.slice(0, HOME_BOOKMARKS).map((bookmark) => (
            <li key={bookmark.href}>
              <BookmarkRow bookmark={bookmark} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects" enterDelay={170}>
      {projects.length === 0 ? (
        <ComingSoon>First project in progress</ComingSoon>
      ) : (
        <ul className="-my-3">
          {projects.map((item) => {
            const content = (
              <>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-foreground">
                    {item.title}
                    {item.href && (
                      <ArrowUpRight
                        className="row-arrow size-3.5 text-muted-foreground"
                        aria-hidden
                      />
                    )}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  {item.year}
                </span>
              </>
            );

            return (
              <li key={item.title}>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${rowClass} items-start`}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="-mx-3 flex items-start gap-4 px-3 py-3">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
