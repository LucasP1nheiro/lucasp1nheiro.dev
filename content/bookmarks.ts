export const categories = ['Databases', 'Career'] as const;
export type Category = (typeof categories)[number];

export interface Bookmark {
  title: string;
  href: string;
  /** Optional one-line note on why it is worth saving. */
  note?: string;
  /** ISO date the bookmark was added, e.g. '2026-12-02'. Drives the month filter. */
  date: string;
  category: Category;
}

/**
 * Add a bookmark:
 *   { title: '…', href: 'https://…', note: '…', date: '2026-12-02', category: 'Databases' }
 * New category? Add it to `categories` above.
 */
export const bookmarks: Bookmark[] = [
  {
    title: 'Interview with Vinesh Rajpurohit',
    href: 'https://databasestory.com/articles/winit.html',
    note: 'Databases, side projects and career advice.',
    date: '2026-12-02',
    category: 'Databases',
  },
  {
    title: 'The absolute beginners guide to databasemaxxing',
    href: 'https://pthorpe92.dev/databasemaxxing/',
    note: 'Database internals from zero: query lifecycle and storage.',
    date: '2026-12-02',
    category: 'Databases',
  },
  {
    title: 'How Database Replication Works',
    href: 'https://www.joesluis.com/blog/how-database-replication-works',
    note: 'Postgres replication, WAL shipping and failover risks.',
    date: '2026-12-02',
    category: 'Databases',
  },
  {
    title: 'Why Uber Engineering Switched from Postgres to MySQL',
    href: 'https://www.uber.com/us/en/blog/postgres-to-mysql-migration/',
    note: 'Write amplification, replication and upgrades at scale.',
    date: '2026-12-02',
    category: 'Databases',
  },
  {
    title: 'Mini-LSM: Build a Database Storage Engine in Rust',
    href: 'https://skyzh.github.io/mini-lsm/#prerequisites',
    note: 'Hands-on course building an LSM-tree, from writes to MVCC.',
    date: '2026-12-02',
    category: 'Databases',
  },
  {
    title: 'High Agency in 30 Minutes',
    href: 'https://www.highagency.com/',
    note: 'George Mack on clear thinking and bias to action.',
    date: '2026-12-02',
    category: 'Career',
  },
];

/** Newest first; within the same day, keeps the order above. */
export const sortedBookmarks = bookmarks
  .map((bookmark, index) => ({ bookmark, index }))
  .sort((a, b) => b.bookmark.date.localeCompare(a.bookmark.date) || a.index - b.index)
  .map(({ bookmark }) => bookmark);
