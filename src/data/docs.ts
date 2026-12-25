import source from './aui-source.json';
import baseZh from './zh/base-ui.json';
import radixZh from './zh/radix-ui.json';
import ariaZh from './zh/react-aria.json';
import animateZh from './zh/animate-ui.json';
import bgZh from './zh/backgrounds.json';

export type LibraryId = 'base-ui' | 'radix-ui' | 'react-aria' | 'animate-ui';

type RawPage = {
  title: string;
  description: string;
  updatedDate?: string;
  usage?: string[];
  code?: { lang: string; code: string }[];
  animations?: string[];
  props?: { name: string; type: string; default: string; description: string }[];
};

type ZhEntry = { desc: string; anim: string[] };

const raw = source as unknown as Record<string, RawPage>;
const zh: Record<LibraryId, Record<string, ZhEntry>> = {
  'base-ui': baseZh as Record<string, ZhEntry>,
  'radix-ui': radixZh as Record<string, ZhEntry>,
  'react-aria': ariaZh as Record<string, ZhEntry>,
  'animate-ui': animateZh as Record<string, ZhEntry>,
};
const bgZhMap = bgZh as Record<string, ZhEntry>;

export const libraryMeta: Record<
  LibraryId,
  { name: string; cn: string; blurb: string; importPath: string; upstream: string }
> = {
  'base-ui': {
    name: 'Base UI',
    cn: 'Base UI',
    blurb: 'shadcn/ui 的新底座，无样式、可组合，状态与无障碍由 Base UI 负责。',
    importPath: '@animate-ui/react/primitives/base-ui',
    upstream: 'https://base-ui.com',
  },
  'radix-ui': {
    name: 'Radix UI',
    cn: 'Radix UI',
    blurb: '最成熟的 headless 原语库，shadcn/ui 的默认底座，API 稳定、生态最大。',
    importPath: '@animate-ui/react/primitives/radix-ui',
    upstream: 'https://www.radix-ui.com',
  },
  'react-aria': {
    name: 'React Aria',
    cn: 'React Aria',
    blurb: 'Adobe 出品，交互与无障碍覆盖最细，适合复杂表单与国际化场景。',
    importPath: '@animate-ui/react/primitives/react-aria',
    upstream: 'https://react-spectrum.adobe.com/react-aria/',
  },
  'animate-ui': {
    name: 'Animate UI',
    cn: 'Animate UI 自有',
    blurb: '不属于任何底座的自有原语：文字、按钮、光标、背景与效果。',
    importPath: '@animate-ui/react/primitives',
    upstream: 'https://animate-ui.com/docs/primitives',
  },
};

export const registryPrimitives: Record<string, string> = {
  'bottom-navigation': 'components-bottom-navigation',
  'carousel': 'components-carousel',
  'code-block': 'components-code-block',
  'flip-button': 'buttons-flip',
  'github-stars-button': 'buttons-github-stars',
  'liquid-button': 'buttons-liquid',
  'page-transition': 'components-page-transition',
  'theme-toggler-button': 'buttons-theme-toggler',
};

export type Primitive = {
  slug: string;
  path: string;
  lib: LibraryId;
  name: string;
  title: string;
  desc: string;
  anim: string[];
  usage: string[];
  importLine: string;
  props: { name: string; type: string; default: string }[];
  install: string[];
  updated?: string;
};

function buildInstall(lib: LibraryId, name: string): string[] {
  if (lib === 'animate-ui') {
    const registry = registryPrimitives[name];
    if (name === 'carousel') {
      return [
        'bun add @animate-ui/react motion embla-carousel-react',
        'bunx shadcn@latest add @animate-ui/components-carousel',
      ];
    }
    return registry
      ? ['bun add @animate-ui/react motion', `bunx shadcn@latest add @animate-ui/${registry}`]
      : ['bun add @animate-ui/react motion'];
  }
  return [
    'bun add @animate-ui/react motion',
    `bunx shadcn@latest add ${name}`,
    `bunx @animate-ui/cli@latest animate ${name}`,
  ];
}

const libOrder: LibraryId[] = ['base-ui', 'radix-ui', 'react-aria', 'animate-ui'];

export const primitives: Primitive[] = libOrder.flatMap((lib) =>
  Object.entries(raw)
    .filter(([slug]) => slug.startsWith(`primitives/${lib}/`))
    .map(([slug, page]) => {
      const name = slug.split('/').pop()!;
      const entry = zh[lib][name];
      return {
        slug: name,
        path: `/docs/${slug}`,
        lib,
        name,
        title: page.title,
        desc: entry?.desc ?? page.description,
        anim: entry?.anim ?? [],
        usage: page.usage?.slice(0, 2) ?? [],
        importLine:
          (page.usage?.[0]?.match(/^import[\s\S]*?from ['"]@animate-ui\/react[^'"]*['"];?/m)?.[0] ?? '') ||
          (lib === 'animate-ui'
            ? `import { ... } from '@animate-ui/react/primitives/${name}';`
            : `import { ${page.title} } from '@animate-ui/react/primitives/${lib}';`),
        props: (page.props ?? []).map((p) => ({ name: p.name, type: p.type, default: p.default })),
        install: buildInstall(lib, name),
        updated: page.updatedDate,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title)),
);

export type Background = {
  slug: string;
  path: string;
  title: string;
  desc: string;
  anim: string[];
  usage: string[];
  props: { name: string; type: string; default: string }[];
  install: string;
  updated?: string;
};

export const backgrounds: Background[] = Object.entries(raw)
  .filter(([slug]) => slug.startsWith('backgrounds/') && slug !== 'backgrounds/index')
  .map(([slug, page]) => {
    const name = slug.split('/').pop()!;
    const entry = bgZhMap[name];
    return {
      slug: name,
      path: `/docs/${slug}`,
      title: page.title.replace(' Background', ''),
      desc: entry?.desc ?? page.description,
      anim: entry?.anim ?? [],
      usage: page.usage?.slice(0, 1) ?? [],
      props: (page.props ?? []).map((p) => ({ name: p.name, type: p.type, default: p.default })),
      install: `bunx shadcn@latest add @animate-ui/backgrounds-${name}`,
      updated: page.updatedDate,
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

const vuePrimitiveKeys = Object.keys(raw).filter(
  (slug) => slug.startsWith('vue/primitives/') && !slug.endsWith('/index'),
);

export const counts = {
  primitives: primitives.length,
  libraries: libOrder.length,
  backgrounds: backgrounds.length,
  ownPrimitives: primitives.filter((p) => p.lib === 'animate-ui').length,
  vuePrimitives: vuePrimitiveKeys.length,
  pages: 15 + primitives.length + backgrounds.length,
  byLib: Object.fromEntries(libOrder.map((lib) => [lib, primitives.filter((p) => p.lib === lib).length])) as Record<
    LibraryId,
    number
  >,
};

export const searchItems = [
  ...primitives.map((p) => ({
    title: p.title,
    desc: p.desc,
    path: p.path,
    group: libraryMeta[p.lib].name,
    lib: p.lib,
  })),
  ...backgrounds.map((b) => ({
    title: `${b.title} 背景`,
    desc: b.desc,
    path: b.path,
    group: '背景',
    lib: 'animate-ui' as LibraryId,
  })),
  {
    title: 'Vue / Reka UI',
    desc: '@animate-ui/vue 把 Reka UI 的原语接上 Motion for Vue，API、slots 与 emits 保持不变。',
    path: '/docs/vue',
    group: '开始',
    lib: 'animate-ui' as LibraryId,
  },
];

export const docNav = [
  {
    label: '开始',
    items: [
      { title: '简介', path: '/docs' },
      { title: '安装', path: '/docs/installation' },
      { title: 'CLI', path: '/docs/cli' },
      { title: '@animate-ui/react', path: '/docs/react' },
      { title: 'Vue / Reka UI', path: '/docs/vue' },
      { title: 'Skills', path: '/docs/skills' },
      { title: 'MCP', path: '/docs/mcp' },
      { title: '无障碍', path: '/docs/accessibility' },
      { title: '更新日志', path: '/docs/changelog' },
    ],
  },
  {
    label: '原语',
    items: [
      { title: '总览', path: '/docs/primitives' },
      ...libOrder.map((lib) => ({
        title: `${libraryMeta[lib].name} · ${counts.byLib[lib]}`,
        path: `/docs/primitives#${lib}`,
      })),
    ],
  },
  {
    label: '背景',
    items: [
      { title: '总览', path: '/docs/backgrounds' },
      ...backgrounds.map((b) => ({ title: `${b.title} 背景`, path: b.path })),
    ],
  },
  {
    label: '图标',
    items: [
      { title: '总览', path: '/docs/icons' },
      { title: '开始使用', path: '/docs/icons/get-started' },
      { title: 'Lucide', path: '/docs/icons/lucide-icons' },
      { title: 'Hugeicons', path: '/docs/icons/hugeicons' },
    ],
  },
];

// Flat reading order, used for previous / next links.
export const flatNav = docNav.flatMap((group) => group.items).filter((item) => !item.path.includes('#'));

export const readingOrder: { title: string; path: string }[] = [
  ...docNav[0].items,
  { title: '原语总览', path: '/docs/primitives' },
  ...libOrder.flatMap((lib) => primitives.filter((p) => p.lib === lib).map((p) => ({ title: p.title, path: p.path }))),
  { title: '背景总览', path: '/docs/backgrounds' },
  ...backgrounds.map((b) => ({ title: `${b.title} 背景`, path: b.path })),
  ...docNav[3].items,
];

export function getAdjacent(path: string) {
  const index = readingOrder.findIndex((item) => item.path === path);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: readingOrder[index - 1] ?? null,
    next: readingOrder[index + 1] ?? null,
  };
}
