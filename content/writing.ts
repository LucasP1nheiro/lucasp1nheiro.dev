import type { ComponentType } from 'react';

export interface Post {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, e.g. '2026-11-11' */
  date: string;
  Content: ComponentType;
}

/**
 * Add a post:
 * 1. Create `content/writing/<slug>.mdx`
 * 2. Import it here and add an entry:
 *
 *   import MyPost from './writing/my-post.mdx';
 *   { slug: 'my-post', title: '…', summary: '…', date: '2026-11-11', Content: MyPost }
 */
export const posts: Post[] = [];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
