'use client';

import { useMemo, useState } from 'react';
import { categories, sortedBookmarks, type Category } from '@/content/bookmarks';
import { cn, formatMonth, monthKey } from '@/lib/utils';
import { BookmarkRow } from './bookmark-row';

const ALL = 'all';

/** Months that have at least one bookmark, newest first. Grows as bookmarks are added. */
const months = [...new Set(sortedBookmarks.map((b) => monthKey(b.date)))];

/** Only show categories that are in use. */
const usedCategories = categories.filter((c) => sortedBookmarks.some((b) => b.category === c));

export function BookmarksBrowser() {
  const [month, setMonth] = useState<string>(ALL);
  const [category, setCategory] = useState<Category | typeof ALL>(ALL);

  const groups = useMemo(() => {
    const filtered = sortedBookmarks.filter(
      (b) =>
        (month === ALL || monthKey(b.date) === month) &&
        (category === ALL || b.category === category),
    );
    // Group by month so the list reads like a log.
    const byMonth = new Map<string, typeof filtered>();
    for (const b of filtered) {
      const key = monthKey(b.date);
      byMonth.set(key, [...(byMonth.get(key) ?? []), b]);
    }
    return [...byMonth.entries()];
  }, [month, category]);

  return (
    <div>
      <div className="space-y-3">
        <FilterGroup
          label="Month"
          value={month}
          onChange={setMonth}
          options={[
            { value: ALL, label: 'All' },
            ...months.map((m) => ({ value: m, label: formatMonth(m) })),
          ]}
        />
        <FilterGroup
          label="Category"
          value={category}
          onChange={(v) => setCategory(v as Category | typeof ALL)}
          options={[
            { value: ALL, label: 'All' },
            ...usedCategories.map((c) => ({ value: c, label: c })),
          ]}
        />
      </div>

      <div className="mt-10" aria-live="polite">
        {groups.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border px-4 py-5 text-sm text-muted-foreground">
            Nothing here for this filter.
          </p>
        ) : (
          groups.map(([key, items]) => (
            <section
              key={key}
              aria-labelledby={`month-${key}`}
              className="py-6 first:pt-0"
            >
              <h2
                id={`month-${key}`}
                className="mb-2 text-sm text-muted-foreground tabular-nums"
              >
                {formatMonth(key)}
                <span className="ml-1.5 text-muted-foreground/60">{items.length}</span>
              </h2>
              <ul className="-mb-3">
                {items.map((bookmark) => (
                  <li key={bookmark.href}>
                    <BookmarkRow bookmark={bookmark} />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}

interface FilterGroupProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

function FilterGroup({ label, value, onChange, options }: FilterGroupProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 w-20 text-sm text-muted-foreground">{label}</span>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              // Frequent action: colors switch instantly; only the press animates.
              'h-8 select-none rounded-full border px-3 text-sm tabular-nums transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:active:scale-100',
              selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:bg-accent hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
