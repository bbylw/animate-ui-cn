import * as React from 'react';
import { useMemo, useRef, useState } from 'react';

type Item = {
  title: string;
  desc: string;
  path: string;
  group: string;
  lib: string;
};

export default function SearchBox({ items, idPrefix = 'doc' }: { items: Item[]; idPrefix?: string }) {
  const inputId = `${idPrefix}-search`;
  const listId = `${idPrefix}-search-results`;
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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
    setActiveIndex(0);
  }, [query]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (event.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (path: string) => {
    window.location.href = path;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!matches.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index + 1) % matches.length);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index - 1 + matches.length) % matches.length);
    }
    if (event.key === 'Enter' && open) {
      event.preventDefault();
      go(matches[activeIndex]?.path ?? matches[0].path);
    }
  };

  const showPop = open && query.trim().length > 0;

  return (
    <div className="side-search-wrap">
      <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
      <label className="sr-only" htmlFor={inputId}>
        搜索文档
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        role="combobox"
        aria-expanded={showPop}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showPop && matches[activeIndex] ? `${idPrefix}-search-option-${activeIndex}` : undefined}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 140)}
        onKeyDown={handleKeyDown}
        placeholder="搜索组件、背景、图标"
        autoComplete="off"
        className="side-search"
      />
      <span className="search-kbd">{matches.length > 0 ? `${matches.length} 条` : '⌘K'}</span>

      {showPop && (
        <div className="search-pop" id={listId} role="listbox" onMouseDown={(event) => event.preventDefault()}>
          {matches.length === 0 ? (
            <p className="search-pop-empty">没有匹配项。试试 dialog、carousel、背景，或图标的英文名。</p>
          ) : (
            <>
              {matches.map((item, index) => (
                <a
                  key={`${item.path}-${index}`}
                  id={`${idPrefix}-search-option-${index}`}
                  href={item.path}
                  role="option"
                  aria-selected={activeIndex === index}
                  className={`search-result${activeIndex === index ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <span className="search-result-title">{item.title}</span>
                  <span className="search-result-group">{item.group}</span>
                  <span className="search-result-desc">{item.desc}</span>
                </a>
              ))}
              <p className="search-hint">↑↓ 选择 · Enter 打开 · Esc 关闭</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
