export interface Project {
  title: string;
  description: string;
  year: string;
  /** Live site or repository. */
  href?: string;
}

/**
 * Side projects, experiments and things I've built (not job history).
 * Add a project:
 *   { title: '…', description: '…', year: '2026', href: 'https://…' }
 */
export const projects: Project[] = [];
