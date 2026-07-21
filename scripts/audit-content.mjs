import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const contentDir = new URL('../src/content/tutorials/', import.meta.url);
const contentPath = fileURLToPath(contentDir);
const prefixes = ['ads-', 'feed-', 'measure-', 'crox-', 'edmx-', 'aiw-', 'seog-', 'ops-'];
const expectedCategories = {
  ads: 36,
  'feed-gmc': 18,
  measurement: 14,
  cro: 18,
  edm: 12,
  'ai-workflow': 10,
  'seo-geo': 6,
  operations: 6,
};
const expectedTypes = { guide: 24, diagnostic: 48, case: 24, playbook: 24 };
const requiredSections = ['先做判断', '常见误判', '验证清单', '适用边界'];

function unquote(value = '') {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function readScalar(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return match ? unquote(match[1]) : '';
}

function readList(frontmatter, key) {
  const inline = frontmatter.match(new RegExp(`^${key}:\\s*\\[(.*)\\]\\s*$`, 'm'));
  if (inline) {
    return inline[1]
      .split(',')
      .map((item) => unquote(item))
      .filter(Boolean);
  }

  const lines = frontmatter.split('\n');
  const start = lines.findIndex((line) => line.trim() === `${key}:`);
  if (start === -1) return [];

  const values = [];
  for (let index = start + 1; index < lines.length; index += 1) {
    const line = lines[index];
    const item = line.match(/^\s+-\s+(.+)$/);
    if (!item) break;
    values.push(unquote(item[1]));
  }
  return values;
}

function parseMarkdown(filename, source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${filename}: 缺少有效 frontmatter`);
  const [, frontmatter, body] = match;
  return {
    filename,
    slug: basename(filename, '.md'),
    frontmatter,
    body,
    title: readScalar(frontmatter, 'title'),
    excerpt: readScalar(frontmatter, 'excerpt'),
    category: readScalar(frontmatter, 'category'),
    contentType: readScalar(frontmatter, 'contentType'),
    level: readScalar(frontmatter, 'level'),
    pillar: readScalar(frontmatter, 'pillar'),
    evidenceType: readScalar(frontmatter, 'evidenceType'),
    freshness: readScalar(frontmatter, 'freshness'),
    privacyReviewed: readScalar(frontmatter, 'privacyReviewed'),
    featured: readScalar(frontmatter, 'featured'),
    draft: readScalar(frontmatter, 'draft'),
    relatedArticles: readList(frontmatter, 'relatedArticles'),
    tags: readList(frontmatter, 'tags'),
  };
}

function pushIssue(bucket, article, message) {
  bucket.push(`${article.slug}: ${message}`);
}

const filenames = (await readdir(contentDir, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => entry.name)
  .filter((name) => prefixes.some((prefix) => name.startsWith(prefix)))
  .sort();
const articles = await Promise.all(
  filenames.map(async (filename) =>
    parseMarkdown(filename, await readFile(join(contentPath, filename), 'utf8'))
  )
);
const articleBySlug = new Map(articles.map((article) => [article.slug, article]));
const issues = { structure: [], quality: [], privacy: [], seo: [] };

if (articles.length !== 120) {
  issues.structure.push(`公开新稿数量应为 120，实际为 ${articles.length}`);
}

for (const [category, expected] of Object.entries(expectedCategories)) {
  const actual = articles.filter((article) => article.category === category).length;
  if (actual !== expected) issues.structure.push(`${category} 应为 ${expected} 篇，实际为 ${actual}`);
}

for (const [contentType, expected] of Object.entries(expectedTypes)) {
  const actual = articles.filter((article) => article.contentType === contentType).length;
  if (actual !== expected) {
    issues.structure.push(`${contentType} 应为 ${expected} 篇，实际为 ${actual}`);
  }
}

const seenTitles = new Map();
const seenExcerpts = new Map();
for (const article of articles) {
  const hanCount = (article.body.match(/[\p{Script=Han}]/gu) ?? []).length;
  if (hanCount < 900) pushIssue(issues.quality, article, `正文仅 ${hanCount} 个汉字，低于 900`);

  for (const section of requiredSections) {
    if (!new RegExp(`^##\\s+.*${section}`, 'm').test(article.body)) {
      pushIssue(issues.structure, article, `缺少章节“${section}”`);
    }
  }

  const requiredScalars = [
    'title',
    'excerpt',
    'category',
    'contentType',
    'level',
    'pillar',
    'evidenceType',
    'freshness',
  ];
  for (const key of requiredScalars) {
    if (!article[key]) pushIssue(issues.structure, article, `缺少 ${key}`);
  }
  if (article.privacyReviewed !== 'true') pushIssue(issues.privacy, article, 'privacyReviewed 不是 true');
  if (article.draft !== 'false') pushIssue(issues.structure, article, 'draft 不是 false');
  if (!['true', 'false'].includes(article.featured)) {
    pushIssue(issues.structure, article, 'featured 不是布尔值');
  }
  if (article.tags.length < 2) pushIssue(issues.seo, article, '标签少于 2 个');

  if (/什么是|零基础|新手入门|开户注册|按钮在哪|术语大全|工具推荐/i.test(article.title)) {
    pushIssue(issues.quality, article, '标题疑似基础百科或工具清单');
  }
  if (!/判断/.test(article.body.slice(0, 500))) {
    pushIssue(issues.quality, article, '开头 500 字内没有明确判断');
  }

  if (article.contentType === 'case') {
    const opening = article.body.slice(0, 420);
    if (!/复合/.test(opening) || !/(不对应任何[^\n]{0,12}项目|虚构|重组)/.test(opening)) {
      pushIssue(issues.privacy, article, '案例开头缺少充分的复合/虚构边界');
    }
  }

  const linkedSlugs = [...article.body.matchAll(/\]\(\/tutorials\/([^/)]+)\/?\)/g)].map(
    (match) => match[1]
  );
  if (article.relatedArticles.length < 2) pushIssue(issues.seo, article, 'relatedArticles 少于 2 篇');
  for (const slug of article.relatedArticles) {
    if (slug === article.slug) pushIssue(issues.seo, article, 'relatedArticles 包含自身');
    if (!articleBySlug.has(slug)) pushIssue(issues.seo, article, `相关文章不存在：${slug}`);
    if (!linkedSlugs.includes(slug)) pushIssue(issues.seo, article, `frontmatter 相关文章未在正文内链：${slug}`);
  }
  for (const slug of linkedSlugs) {
    if (!articleBySlug.has(slug)) pushIssue(issues.seo, article, `正文内链目标不存在：${slug}`);
  }

  const titleKey = article.title.replace(/[\s：:，,。！？?!、—-]/g, '').toLowerCase();
  if (seenTitles.has(titleKey)) {
    pushIssue(issues.seo, article, `标题与 ${seenTitles.get(titleKey)} 重复`);
  }
  seenTitles.set(titleKey, article.slug);

  const excerptKey = article.excerpt.replace(/\s/g, '');
  if (seenExcerpts.has(excerptKey)) {
    pushIssue(issues.seo, article, `摘要与 ${seenExcerpts.get(excerptKey)} 重复`);
  }
  seenExcerpts.set(excerptKey, article.slug);
  if (article.title.length < 12 || article.title.length > 62) {
    pushIssue(issues.seo, article, `标题长度 ${article.title.length} 不在 12–62`);
  }
  if (article.excerpt.length < 34 || article.excerpt.length > 140) {
    pushIssue(issues.seo, article, `摘要长度 ${article.excerpt.length} 不在 34–140`);
  }

  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(article.body)) {
    pushIssue(issues.privacy, article, '正文含邮箱格式');
  }
  if (/\b(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:com|net|org|co|io|cn)\b/i.test(article.body)) {
    pushIssue(issues.privacy, article, '正文含外部域名，需确认不是项目标识');
  }
  if (/\b\d{9,}\b/.test(article.body)) pushIssue(issues.privacy, article, '正文含 9 位以上连续数字');
  if (/[¥￥$€£]\s?\d/.test(article.body)) pushIssue(issues.privacy, article, '正文含精确货币数字');
}

const caseCount = articles.filter((article) => article.contentType === 'case').length;
const featuredCount = articles.filter((article) => article.featured === 'true').length;
const summary = {
  total: articles.length,
  categories: Object.fromEntries(
    Object.keys(expectedCategories).map((category) => [
      category,
      articles.filter((article) => article.category === category).length,
    ])
  ),
  contentTypes: Object.fromEntries(
    Object.keys(expectedTypes).map((contentType) => [
      contentType,
      articles.filter((article) => article.contentType === contentType).length,
    ])
  ),
  caseCount,
  featuredCount,
};

console.log('CONTENT_AUDIT_SUMMARY');
console.log(JSON.stringify(summary, null, 2));
for (const [round, roundIssues] of Object.entries(issues)) {
  console.log(`\n${round.toUpperCase()}_AUDIT: ${roundIssues.length === 0 ? 'PASS' : 'FAIL'}`);
  for (const issue of roundIssues) console.log(`- ${issue}`);
}

if (Object.values(issues).some((roundIssues) => roundIssues.length > 0)) process.exitCode = 1;
