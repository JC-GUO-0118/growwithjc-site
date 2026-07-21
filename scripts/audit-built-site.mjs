import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectPath = fileURLToPath(new URL('..', import.meta.url));
const distPath = join(projectPath, 'dist');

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

const files = await walk(distPath);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const tutorialFiles = htmlFiles.filter((file) => relative(distPath, file).startsWith('tutorials/'));
const issues = [];

if (tutorialFiles.length !== 121) {
  issues.push(`tutorial HTML 应为 121（120 篇 + 索引），实际为 ${tutorialFiles.length}`);
}

for (const file of htmlFiles) {
  const source = await readFile(file, 'utf8');
  const route = routeForFile(file);
  const titleCount = count(source, /<title>[^<]+<\/title>/g);
  const descriptionCount = count(source, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/g);
  const canonicalCount = count(source, /<link\s+rel="canonical"\s+href="[^"]+"\s*\/?>/g);
  const h1Count = count(source, /<h1(?:\s[^>]*)?>/g);

  if (titleCount !== 1) issues.push(`${route}: title 数量为 ${titleCount}`);
  if (descriptionCount !== 1) issues.push(`${route}: description 数量为 ${descriptionCount}`);
  if (canonicalCount !== 1) issues.push(`${route}: canonical 数量为 ${canonicalCount}`);
  if (!route.startsWith('/courses') && h1Count !== 1) issues.push(`${route}: h1 数量为 ${h1Count}`);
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
      sitemapFiles: sitemapFiles.length,
      issues: issues.length,
    },
    null,
    2
  )
);
for (const issue of issues) console.log(`- ${issue}`);
if (issues.length > 0) process.exitCode = 1;
