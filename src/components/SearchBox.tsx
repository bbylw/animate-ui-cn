import * as React from 'react';
import { useMemo, useRef, useState } from 'react';

type Item = {
  title: string;
  desc: string;
  path: string;
  group: string;
  lib: string;
};

export default function SearchBox({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return items
      .map((item) => {
        const title = item.title.toLowerCase();
        const score =
          title === q
            ? 100
            : title.startsWith(q)
              ? 80
              : title.includes(q)
                ? 60
                : item.group.toLowerCase().includes(q)
                  ? 30
                  : item.desc.toLowerCase().includes(q)
                    ? 20
                    : item.path.toLowerCase().includes(q)
                      ? 10
                      : 0;
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [items, query]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative">
      <label className="sr-only" htmlFor="doc-search">
        搜索文档
      </label>
      <input
        ref={inputRef}
        id="doc-search"
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 140)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && matches[0]) window.location.href = matches[0].path;
        }}
        placeholder="搜索组件"
        autoComplete="off"
        className="side-search pr-12"
      />
      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[0.6875rem] text-[#77776f]">
        {matches.length > 0 ? `${matches.length} 条` : '⌘K'}
      </span>

      {open && query.trim() && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[52vh] overflow-y-auto border border-[#dedcd3] bg-paper p-1 text-soot">
          {matches.length === 0 ? (
            <p className="px-2 py-3 text-[0.8125rem] text-[#66665f]">
              没有匹配项，试试 dialog、toast 或背景。
            </p>
          ) : (
            matches.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="block px-2 py-1.5 transition-colors hover:bg-lime"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[0.875rem] font-medium">{item.title}</span>
                  <span className="shrink-0 text-[0.75rem] text-[#66665f]">{item.group}</span>
                </span>
                <span className="mt-0.5 block truncate text-[0.8125rem] text-[#66665f]">{item.desc}</span>
              </a>
            ))
          )}
        </div>
      )}
    </div>
  );
}
