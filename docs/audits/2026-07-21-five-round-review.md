# 个人网站五轮验收记录

日期：2026-07-21
状态：本地已验证，未部署、未发布

## 验收对象

- 120 篇公开文章
- 8 个问题域专题页
- 10 个完整速查资源
- 首页、知识库、About、FAQ、Subscribe 与全局导航
- Astro 静态构建、canonical、sitemap、JSON-LD、站内链接和移动端交互

公开内容只取 `draft: false` 且 `privacyReviewed: true` 的文章，以及 `status: full` 的资源。旧基础稿和课程详情不进入公开主线。

## 第一轮：数量、结构与内容模型

命令：`npm run audit:content`

结果：PASS。

- 总数：120 篇
- 问题域：广告 36、Feed / GMC 18、追踪与归因 14、CRO / Checkout 18、EDM / CRM 12、AI 工作流 10、SEO / GEO 6、经营与利润 6
- 内容形态：支柱指南 24、诊断决策 48、复合案例 24、验证执行 24
- Featured：26 篇
- 每篇均通过长度、必需章节、frontmatter、相关文章和有效内链检查

## 第二轮：基础度、重复度与阅读价值

结果：PASS。

- 独立内容终审未发现必须下线的“术语百科、按钮说明或工具清单”文章。
- 文章价值集中在判断顺序、证据链、误判、停止条件和验收方法，不复述平台帮助中心。
- 标题与摘要相似度未发现高风险搜索意图重叠。
- 广告 36 篇已覆盖账户结构、查询路由、Search、Shopping、PMax、Meta、预算与利润、拒登、异常和追踪。
- 核心广告文章已补充到追踪、Feed、CRO 与单位经济的跨问题域内链。
- 自媒体选题不在本次公开内容范围；源码与公开内容扫描未发现小红书、公众号、自媒体或个人 IP 选题混入。

## 第三轮：隐私、证据边界与平台时效

结果：PASS。

- 独立隐私审核覆盖 120 篇文章、10 个资源、静态页面、全局文案和构建后的 145 个 HTML 页面。
- 未发现真实品牌、项目、客户、域名、账号、邮箱、ID、精确金额、精确绩效或可反推的组合数据。
- Vault 高风险候选对照结果为空；审核过程不在报告中复述任何私密原文。
- 24 篇案例均使用复合虚拟案例边界；其中 12 篇较弱声明已统一补强为不可反推来源的强声明。
- 平台术语与高层机制已按当日官方资料抽样核验，未发现必须修改的过时 slug。

官方抽样入口：

- [Google Ads Performance Max](https://support.google.com/google-ads/answer/10724817?hl=en)
- [Google Ads primary / secondary conversion actions](https://support.google.com/google-ads/answer/11461796?hl=en)
- [Google Tag Platform Consent Mode](https://developers.google.com/tag-platform/security/guides/consent)
- [Merchant Center product data specification](https://support.google.com/merchants/answer/7052112?hl=en)
- [Shopify pixels and customer events](https://help.shopify.com/en/manual/promoting-marketing/pixels)

## 第四轮：SEO、路由与构建产物

命令：`npm run build`、`npm run audit:build`

结果：PASS。

- Astro build：145 个静态页面
- Tutorial HTML：121 个，即 120 篇详情页加 1 个知识库索引
- 8 个专题页和 10 个资源详情页均生成
- Course detail：0 个；旧课程详情地址返回 404
- Sitemap：2 个 XML 文件，未包含 `/courses`
- 构建级问题：0
- 每个公开页面均通过 title、description、canonical 与单一 H1 检查
- 文章页均包含 Article JSON-LD
- 普通内部链接和 fragment anchor 未发现坏链

## 第五轮：视觉、响应式、可访问性与交互

结果：PASS。

- Playwright 真实浏览器抽检视口：1440 × 1100、390 × 844
- 抽检：首页、知识库、广告专题、文章详情、资源详情
- 五类代表页面在 390 px 视口下均为 `scrollWidth === innerWidth`，无横向溢出
- 长标题和导语已增加移动端换行保护
- 移动导航展开后 `aria-expanded="true"`，Header 进入打开状态
- 知识库选择“广告投放系统 + 复合案例”后，URL 同步为 `?category=ads&type=case`，两个筛选按钮的 `aria-pressed` 均正确，展示 7 篇
- `prefers-reduced-motion`、键盘焦点样式和语义导航保留

截图证据位于 `docs/audits/screenshots/`：

- `home-desktop.png` / `home-mobile.png`
- `library-desktop.png` / `library-mobile.png`
- `topic-ads-desktop.png`
- `article-desktop.png` / `article-mobile.png`
- `resource-desktop.png` / `resource-mobile.png`

## 剩余边界

- 当前是本地已验证产物，不等于线上已发布。
- 本仓库当前没有安装 `@astrojs/check` 与 `typescript`，因此没有运行独立 `astro check`；Astro 内容类型生成和生产构建已通过。
- 平台界面、字段和政策会变化。高时效文章保留 `verify-before-use` 边界，具体执行前仍应回查当日官方资料。
