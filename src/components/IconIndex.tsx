import { useMemo, useState } from 'react';
import { Bell } from '@/components/animate-ui/icons/bell';
import { Heart } from '@/components/animate-ui/icons/heart';

export default function IconIndex({
  names,
  prefix,
  library,
}: {
  names: string[];
  prefix: string;
  library: string;
}) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? names.filter((name) => name.includes(q)) : names;
  }, [names, query]);

  const copy = async (name: string) => {
    const command = `bunx shadcn@latest add @animate-ui/${prefix}-${name}`;
    try {
      await navigator.clipboard.writeText(command);
      setCopied(name);
      window.setTimeout(() => setCopied(null), 1400);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="icon-index">
      <div className="icon-preview" data-ui="">
        <div className="icon-preview-item">
          <Bell size={40} animateOnHover />
          <span>Bell</span>
        </div>
        <div className="icon-preview-item">
          <Heart size={40} animateOnHover />
          <span>Heart</span>
        </div>
        <p>把鼠标放上去：图标用自己的方式动，而不是整体缩放。点击下方任意名称，复制该图标的安装命令。</p>
      </div>

      <div className="icon-tools">
        <label className="sr-only" htmlFor={`icon-search-${prefix}`}>
          搜索 {library} 图标
        </label>
        <input
          id={`icon-search-${prefix}`}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`搜索 ${library} 图标，共 ${names.length} 个`}
          className="icon-search"
        />
        <span className="icon-count">{filtered.length}</span>
      </div>

      <ul className="icon-grid">
        {filtered.map((name) => (
          <li key={name}>
            <button type="button" onClick={() => copy(name)} className="icon-chip press" title={`复制 ${name} 的安装命令`}>
              <span>{name}</span>
              <span className="icon-chip-copy">{copied === name ? '已复制' : '复制'}</span>
            </button>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && <p className="icon-empty">没有匹配的图标。</p>}
    </div>
  );
}
