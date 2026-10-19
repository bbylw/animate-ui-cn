import fs from 'node:fs';
import path from 'node:path';

const docsRoot = process.argv[2] || '/tmp/aui-docs/apps/v2/content/docs';
const out = process.argv[3] || './src/data/aui-source.json';

function read(p) { return fs.readFileSync(p, 'utf8'); }

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  if (!m) return fm;
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) {
      const k = line.slice(0, i).trim();
      let v = line.slice(i + 1).trim();
      v = v.replace(/^['"]|['"]$/g, '');
      fm[k] = v;
    }
  }
  return fm;
}

function codeBlocks(src) {
  const blocks = [];
  const re = /```(tsx|npm|bash|json|txt)\n([\s\S]*?)```/g;
  let m;
  while ((m = re.exec(src))) blocks.push({ lang: m[1], code: m[2].trim() });
  return blocks;
}

function section(src, name) {
  const re = new RegExp(`^## ${name}\\s*$`, 'm');
  const m = re.exec(src);
  if (!m) return '';
  const start = m.index + m[0].length;
  const rest = src.slice(start);
  const next = rest.search(/^## /m);
  return next === -1 ? rest : rest.slice(0, next);
}

function bullets(text) {
  return [...text.matchAll(/^- (.*)$/gm)].map((m) => m[1].replace(/\s+/g, ' ').trim());
}

function matchBraces(s, openIndex) {
  let depth = 0;
  let quote = null;
  for (let i = openIndex; i < s.length; i++) {
    const c = s[i];
    if (quote) {
      if (c === '\\') { i++; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function parseTypeTable(src) {
  const results = [];
  let idx = 0;
  while ((idx = src.indexOf('<TypeTable', idx)) !== -1) {
    const t = src.indexOf('type={{', idx);
    if (t === -1) break;
    const open = src.indexOf('{{', t);
    const startObj = open + 1; // points at '{'
    const end = matchBraces(src, startObj);
    if (end === -1) break;
    const inner = src.slice(startObj, end + 1);
    try {
      // eslint-disable-next-line no-new-func
      const obj = new Function(`return (${inner});`)();
      for (const [name, v] of Object.entries(obj)) {
        results.push({
          name,
          type: typeof v.type === 'string' ? v.type : JSON.stringify(v.type),
          default: typeof v.default === 'string' ? v.default : v.default === undefined ? '' : JSON.stringify(v.default),
          description: typeof v.description === 'string' ? v.description : '',
        });
      }
    } catch (e) {
      results.push({ name: '__parse_error__', type: '', default: '', description: String(e.message) });
    }
    idx = end;
  }
  return results;
}

const result = {};
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.mdx')) {
      const src = read(p);
      const rel = path.relative(docsRoot, p).replace(/\\/g, '/').replace(/\.mdx$/, '');
      const fm = frontmatter(src);
      const usageSection = section(src, 'Usage');
      const animationSection = section(src, 'Animation');
      result[rel] = {
        ...fm,
        usage: codeBlocks(usageSection).filter((b) => b.lang === 'tsx').map((b) => b.code),
        code: codeBlocks(src),
        animations: bullets(animationSection),
        props: parseTypeTable(src),
      };
    }
  }
}
walk(docsRoot);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(result, null, 2));
console.log('wrote', out, Object.keys(result).length, 'pages');
