import * as React from 'react';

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
  const [copied, setCopied] = React.useState(false);
  const commands = MANAGERS[manager];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${commands.add}\n${commands.cli}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="cta-panel" data-ui="">
      <div className="cta-panel-head">
        <span>在项目根目录执行</span>
        <div className="cta-managers" role="group" aria-label="包管理器">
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

      <p className="cta-step">第一步 · 安装依赖</p>
      <code className="cta-command">
        <span className="lime">$</span> {commands.add}
      </code>

      <p className="cta-step">第二步 · 接入组件</p>
      <code className="cta-command">
        <span className="lime">$</span> {commands.cli}
      </code>

      <div className="cta-actions">
        <button type="button" className="cta-copy press" onClick={copy}>
          {copied ? '已复制两条命令' : '复制两条命令'}
        </button>
        <a href="/docs/installation" className="cta-doclink">
          阅读安装文档
        </a>
      </div>
    </div>
  );
}
