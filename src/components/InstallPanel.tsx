import * as React from 'react';
import { Check, Copy } from 'lucide-react';

type Manager = 'npm' | 'pnpm' | 'yarn' | 'bun';

const MANAGERS: Record<Manager, { add: string; cli: string }> = {
  npm: {
    add: 'npm install @animate-ui/react motion',
    cli: 'npx @animate-ui/cli@latest animate all',
  },
  pnpm: {
    add: 'pnpm add @animate-ui/react motion',
    cli: 'pnpm dlx @animate-ui/cli@latest animate all',
  },
  yarn: {
    add: 'yarn add @animate-ui/react motion',
    cli: 'yarn dlx @animate-ui/cli@latest animate all',
  },
  bun: {
    add: 'bun add @animate-ui/react motion',
    cli: 'bunx @animate-ui/cli@latest animate all',
  },
};

const ORDER: Manager[] = ['npm', 'pnpm', 'yarn', 'bun'];

export default function InstallPanel() {
  const [manager, setManager] = React.useState<Manager>('bun');
  const [copied, setCopied] = React.useState<string | null>(null);
  const commands = MANAGERS[manager];

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  const rows = [
    { key: 'add', label: '01 · 安装依赖', command: commands.add },
    { key: 'cli', label: '02 · 接入组件', command: commands.cli },
  ];

  return (
    <div className="install-panel" data-ui="">
      <div className="install-head">
        <span>在项目根目录执行</span>
        <div className="install-managers" role="group" aria-label="包管理器">
          {ORDER.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={manager === name}
              onClick={() => setManager(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {rows.map((row) => (
        <div className="install-row" key={row.key}>
          <span className="install-step-label">{row.label}</span>
          <code className="install-command">
            <span className="prompt">$</span>
            {row.command}
          </code>
          <button
            type="button"
            className="install-copy"
            onClick={() => copy(row.command, row.key)}
            aria-label={`复制${row.label}命令`}
          >
            {copied === row.key ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
      ))}

      <div className="install-foot">
        <button
          type="button"
          className="install-copy-all press"
          onClick={() => copy(`${commands.add}\n${commands.cli}`, 'all')}
        >
          {copied === 'all' ? '已复制两条命令' : '复制两条命令'}
        </button>
        <a className="install-doclink" href="/docs/installation">
          阅读安装文档
        </a>
      </div>
    </div>
  );
}
