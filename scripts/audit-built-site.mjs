import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectPath = fileURLToPath(new URL('..', import.meta.url));
const distPath = join(projectPath, 'dist');
const vercelConfigPath = join(projectPath, 'vercel.json');
const tutorialInventorySnapshot = 120;
const publicPlaceholderPatterns = [
  { label: '后面接入', pattern: /后面接入/ },
  { label: '即将接入', pattern: /即将接入/ },
  { label: 'TODO', pattern: /\bTODO\b/i },
];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function count(source, pattern) {
  return [...source.matchAll(pattern)].length;
}

function routeForFile(file) {
  const path = relative(distPath, file).replaceAll('\\', '/');
  if (path === 'index.html') return '/';
  return `/${path.replace(/\/index\.html$/, '/').replace(/\.html$/, '')}`;
}

function targetFileForHref(sourceFile, href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || /^(?:https?:|mailto:|tel:|javascript:|data:)/.test(clean)) return null;
  const absolutePath = clean.startsWith('/')
    ? join(distPath, clean)
    : resolve(dirname(sourceFile), clean);
  if (absolutePath.endsWith('/')) return join(absolutePath, 'index.html');
  if (/\.[a-z0-9]+$/i.test(absolutePath)) return absolutePath;
  return join(absolutePath, 'index.html');
}

function redirectTarget(source) {
  const meta = source.match(
    /<meta\s+http-equiv=["']refresh["']\s+content=["'][^"']*?url=([^"']+)["'][^>]*>/i
  );
  return meta?.[1]?.trim() ?? null;
}

const files = await walk(distPath);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const tutorialFiles = htmlFiles.filter((file) => relative(distPath, file).startsWith('tutorials/'));
const tutorialArticleFiles = tutorialFiles.filter(
  (file) => relative(distPath, file).replaceAll('\\', '/') !== 'tutorials/index.html'
);
const issues = [];

try {
  const vercelConfig = JSON.parse(await readFile(vercelConfigPath, 'utf8'));
  for (const source of ['/courses/', '/courses/:path*']) {
    const courseRedirect = vercelConfig.redirects?.find(
      (redirect) => redirect.source === source
    );
    if (
      !courseRedirect ||
      courseRedirect.destination !== '/tutorials' ||
      courseRedirect.permanent !== true
    ) {
      issues.push(`vercel.json: 缺少 ${source} 到 /tutorials 的永久重定向`);
    }
  }
} catch (error) {
  issues.push(`vercel.json: 无法读取或解析（${error.message}）`);
}

for (const file of htmlFiles) {
  const source = await readFile(file, 'utf8');
  const route = routeForFile(file);

  for (const placeholder of publicPlaceholderPatterns) {
    if (placeholder.pattern.test(source)) {
      issues.push(`${route}: 含公开占位文案“${placeholder.label}”`);
    }
  }

  if (route === '/courses/' || route === '/courses') {
    const target = redirectTarget(source);
    if (target !== '/tutorials') {
      issues.push(`${route}: 应仅重定向到 /tutorials，实际为 ${target ?? '未检测到重定向'}`);
    }
    continue;
  }

  const titleCount = count(source, /<title>[^<]+<\/title>/g);
  const descriptionCount = count(source, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/g);
  const canonicalCount = count(source, /<link\s+rel="canonical"\s+href="[^"]+"\s*\/?>/g);
  const h1Count = count(source, /<h1(?:\s[^>]*)?>/g);

  if (titleCount !== 1) issues.push(`${route}: title 数量为 ${titleCount}`);
  if (descriptionCount !== 1) issues.push(`${route}: description 数量为 ${descriptionCount}`);
  if (canonicalCount !== 1) issues.push(`${route}: canonical 数量为 ${canonicalCount}`);
  if (h1Count !== 1) issues.push(`${route}: h1 数量为 ${h1Count}`);
  if (route.startsWith('/tutorials/') && route !== '/tutorials/') {
    if (!source.includes('"@type":"Article"')) issues.push(`${route}: 缺少 Article JSON-LD`);
    if (
      source.includes('<p class="doc-kicker">复合案例 /') &&
      (!source.includes('class="article-boundary-note"') || !source.includes('不对应任何单一项目'))
    ) {
      issues.push(`${route}: 复合案例缺少公开虚拟化边界`);
    }
  }

  const hrefs = [...source.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    const target = targetFileForHref(file, href);
    if (!target) continue;
    try {
      if (!(await stat(normalize(target))).isFile()) issues.push(`${route}: 断链 ${href}`);
    } catch {
      issues.push(`${route}: 断链 ${href}`);
    }
  }
}

const sitemapFiles = files.filter((file) => /sitemap.*\.xml$/.test(file));
if (sitemapFiles.length === 0) issues.push('未生成 sitemap XML');
const sitemapText = (
  await Promise.all(sitemapFiles.map((file) => readFile(file, 'utf8')))
).join('\n');
if (sitemapText.includes('/courses')) issues.push('sitemap 仍包含归档课程路由');

console.log('BUILT_SITE_AUDIT');
console.log(
  JSON.stringify(
    {
      htmlPages: htmlFiles.length,
      tutorialPages: tutorialFiles.length,
      tutorialArticleInventory: {
        snapshot: tutorialInventorySnapshot,
        current: tutorialArticleFiles.length,
      },
      sitemapFiles: sitemapFiles.length,
      issues: issues.length,
    },
    null,
    2
  )
);
for (const issue of issues) console.log(`- ${issue}`);
if (issues.length > 0) process.exitCode = 1;
