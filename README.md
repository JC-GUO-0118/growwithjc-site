# astro-site

中文独立站增长诊断知识库，当前正式域名为 `https://www.growwithjc.com`。

## 本地开发

```bash
npm install
npm run dev
```

默认开发地址：

```bash
http://localhost:4321
```

## 常用命令

```bash
npm run dev
npm run build
npm run preview
```

## 部署说明

- 当前生产部署在 Vercel
- 主域名统一为 `https://www.growwithjc.com`
- `https://growwithjc.com` 会 308 跳转到 `https://www.growwithjc.com`

## 内容位置

- 文章：`src/content/tutorials`
- 资源：`src/content/resources`
- 专题 Hub：`src/pages/topics/[category].astro`
- 课程：`src/content/courses`
- 站点配置：`src/data/site.ts`
- 内容聚合逻辑：`src/data/content.ts`

## 公开内容规则

- 公开文章必须设置 `privacyReviewed: true` 且 `draft: false`；否则不会生成公开路由。
- 案例只能使用明确标注的复合场景和示意数据，不得保留项目、客户、账号或可反推信息。
- `freshness: verify-before-use` 表示平台界面、政策或机制在执行前必须回查当前官方资料。
- 历史基础稿保留在仓库，但不会进入公开知识库；课程模块当前同样不进入主导航或 sitemap。
- 本地构建通过不等于已经部署。生产发布仍需单独查看 diff、批准并回读线上结果。

## 维护注意

- 不要提交 `.vercel`、`node_modules`、`dist`、`.astro`
- 如果新增正式域名或更换主域名，需要同步检查：
  - `astro.config.mjs`
  - `vercel.json`
  - `public/robots.txt`
- 文章详情页顶部已经有页面标题，Markdown 正文里即使保留 `# 一级标题`，页面也会自动隐藏正文首个重复 `h1`

## 当前已完成的站点基础

- 正式域名已切到 Vercel
- canonical / og:url / sitemap 已统一到 `www.growwithjc.com`
- `robots.txt` 已上线
- 基础 Open Graph / Twitter meta 已补齐
