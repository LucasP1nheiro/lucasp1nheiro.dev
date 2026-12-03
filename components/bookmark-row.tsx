import { ArrowUpRight } from 'lucide-react';
import type { Bookmark } from '@/content/bookmarks';
import { rowClass } from './section';

export function BookmarkRow({ bookmark }: { bookmark: Bookmark }) {
  return (
    <a
      href={bookmark.href}
      target="_blank"
      rel="noreferrer"
      className={`${rowClass} items-start`}
    >
      <span className="min-w-0 flex-1">
        <span className="text-foreground">{bookmark.title}</span>
        {bookmark.note && (
          <span className="mt-0.5 block text-sm text-muted-foreground">{bookmark.note}</span>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
        {new URL(bookmark.href).hostname.replace(/^www\./, '')}
        <ArrowUpRight className="row-arrow size-3.5" aria-hidden />
      </span>
    </a>
  );
}
