import { createHighlighter, type Highlighter } from 'shiki';

let highlighterPromise: Promise<Highlighter> | null = null;

const langs = ['tsx', 'jsx', 'ts', 'js', 'vue', 'bash', 'json', 'css', 'html', 'md', 'txt'];

export function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark-default'],
      langs,
    });
  }
  return highlighterPromise;
}

export function cleanCode(code: string) {
  return code
    .split('\n')
    .map((line) => line.replace(/\s*\/\/ \[!code [^\]]+\]\s*$/, ''))
    .join('\n')
    .trim();
}
