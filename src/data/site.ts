export type NavItem = {
  href: string;
  label: string;
};

export type SidebarLink = {
  href: string;
  label: string;
  description?: string;
};

export type SidebarGroup = {
  title: string;
  links: SidebarLink[];
};

export type TutorialCategory =
  | 'ads'
  | 'feed-gmc'
  | 'measurement'
  | 'cro'
  | 'edm'
  | 'ai-workflow'
  | 'seo-geo'
  | 'operations'
  | 'shopify'
  | 'strategy';
export type TutorialSeries = 'edm-foundations' | 'cro-foundations';
export type TutorialContentType = 'guide' | 'diagnostic' | 'case' | 'playbook';
export type TutorialLevel = 'operator' | 'diagnostic' | 'advanced';
export type TutorialEvidenceType = 'operating-framework' | 'composite-case' | 'verification-playbook';
export type TutorialFreshness = 'principle' | 'verify-before-use';

export const tutorialCategoryLabels: Record<TutorialCategory, string> = {
  ads: '广告投放系统',
  'feed-gmc': 'Feed / GMC',
  measurement: '追踪与归因',
  cro: 'CRO / Checkout',
  edm: 'EDM / CRM',
  'ai-workflow': 'AI 工作流',
  'seo-geo': 'SEO / GEO',
  operations: '经营与利润',
  shopify: 'Shopify 运营',
  strategy: '增长策略',
};

export const tutorialCategoryOrder: TutorialCategory[] = [
  'ads',
  'feed-gmc',
  'measurement',
  'cro',
  'edm',
  'ai-workflow',
  'seo-geo',
  'operations',
];

export const tutorialCategoryMeta: Record<
  TutorialCategory,
  { code: string; title: string; description: string; targetCount: number }
> = {
  ads: {
    code: '01',
    title: '广告投放系统',
    description: '从业务结构、查询路由、预算与利润出发，判断投放为什么失效。',
    targetCount: 36,
  },
  'feed-gmc': {
    code: '02',
    title: 'Feed / GMC',
    description: '把商品数据、网站事实、审核稳定性和广告理解连成一条证据链。',
    targetCount: 18,
  },
  measurement: {
    code: '03',
    title: '追踪与归因',
    description: '识别漏记、重复、口径差异和自动出价正在学习什么。',
    targetCount: 14,
  },
  cro: {
    code: '04',
    title: 'CRO / Checkout',
    description: '从广告点击往后定位页面说服、路径、信任和支付摩擦。',
    targetCount: 18,
  },
  edm: {
    code: '05',
    title: 'EDM / CRM',
    description: '建立最低可用留存系统，并把触达结果接回利润与用户阶段。',
    targetCount: 12,
  },
  'ai-workflow': {
    code: '06',
    title: 'AI 工作流',
    description: '用任务契约、证据回读和人工闸门，把 AI 接入真实运营。',
    targetCount: 10,
  },
  'seo-geo': {
    code: '07',
    title: 'SEO / GEO',
    description: '建立既能被搜索抓取，也能被机器准确理解和引用的事实层。',
    targetCount: 6,
  },
  operations: {
    code: '08',
    title: '经营与利润',
    description: '用单位经济、风险和停止条件约束增长，不让规模掩盖亏损。',
    targetCount: 6,
  },
  shopify: {
    code: 'L1',
    title: 'Shopify 运营（归档）',
    description: '历史分类，仅用于兼容旧稿。',
    targetCount: 0,
  },
  strategy: {
    code: 'L2',
    title: '增长策略（归档）',
    description: '历史分类，仅用于兼容旧稿。',
    targetCount: 0,
  },
};

export const tutorialContentTypeLabels: Record<TutorialContentType, string> = {
  guide: '支柱指南',
  diagnostic: '诊断决策',
  case: '复合案例',
  playbook: '验证执行',
};

export const tutorialLevelLabels: Record<TutorialLevel, string> = {
  operator: '经营判断',
  diagnostic: '诊断进阶',
  advanced: '系统进阶',
};

export const tutorialEvidenceLabels: Record<TutorialEvidenceType, string> = {
  'operating-framework': '通用运营框架',
  'composite-case': '复合场景',
  'verification-playbook': '验证流程',
};

export const tutorialFreshnessLabels: Record<TutorialFreshness, string> = {
  principle: '稳定原则',
  'verify-before-use': '执行前核对当前规则',
};

export const tutorialCategoryResources: Partial<Record<TutorialCategory, string[]>> = {
  ads: ['ads-account-health-decision-tree', 'ads-budget-profit-gate'],
  'feed-gmc': ['feed-gmc-diagnosis-matrix', 'feed-field-priority-table'],
  measurement: ['measurement-acceptance-pack'],
  cro: ['cro-evidence-capture-sheet'],
  edm: ['edm-minimum-system-map'],
  'ai-workflow': ['ai-task-contract-template'],
  'seo-geo': ['seo-geo-fact-layer-checklist'],
  operations: ['unit-economics-stoplight', 'ads-budget-profit-gate'],
};

export const tutorialSeriesOrder: TutorialSeries[] = ['edm-foundations', 'cro-foundations'];

export const tutorialSeriesMeta: Record<
  TutorialSeries,
  {
    label: string;
    shortLabel: string;
    title: string;
    description: string;
  }
> = {
  'edm-foundations': {
    label: 'EDM 系列',
    shortLabel: 'EDM',
    title: '从什么时候开始做，到自动化怎么搭',
    description: '先判断为什么要收邮箱，再搭基础 Flow、养信誉、做分层和复盘。',
  },
  'cro-foundations': {
    label: 'CRO 系列',
    shortLabel: 'CRO',
    title: '从诊断到修复，把顺序先摆正',
    description: '先确认问题卡在哪一层，再修页面、信任、路径和结账摩擦。',
  },
};

export type TutorialItem = {
  slug: string;
  title: string;
  category: TutorialCategory;
  categoryLabel: string;
  series?: TutorialSeries;
  seriesLabel?: string;
  seriesOrder?: number;
  seriesStepLabel?: string;
  excerpt: string;
  contentType: TutorialContentType;
  contentTypeLabel: string;
  level: TutorialLevel;
  levelLabel: string;
  pillar: string;
  readTime: string;
  publishedAt: Date;
  updatedAt?: Date;
  tags: string[];
  relatedArticles: string[];
  relatedResources: string[];
  evidenceType: TutorialEvidenceType;
  evidenceLabel: string;
  freshness: TutorialFreshness;
  freshnessLabel: string;
  featured: boolean;
};

export type ResourceType = 'sop' | 'template' | 'checklist' | 'toolkit' | 'quickref';
export type ResourceStatus = 'preview' | 'full';

export const resourceTypeLabels: Record<ResourceType, string> = {
  sop: 'SOP（标准操作流程）',
  template: '模板',
  checklist: '检查清单',
  toolkit: '工具栈推荐',
  quickref: '速查卡',
};

export const resourceTypeChipLabels: Record<ResourceType, string> = {
  sop: 'SOP',
  template: '模板',
  checklist: '清单',
  toolkit: '工具栈',
  quickref: '速查',
};

export const resourceTypeOrder: ResourceType[] = ['sop', 'template', 'checklist', 'toolkit', 'quickref'];

export type ResourceRelatedLink = {
  slug: string;
  title: string;
};

export type ResourceItem = {
  slug: string;
  title: string;
  type: ResourceType;
  typeLabel: string;
  description: string;
  status: ResourceStatus;
  statusBadge: string;
  statusLabel?: string;
  relatedTutorials: string[];
  href: string;
};

export type CourseStatus = '即将上线';

export type CourseItem = {
  slug: string;
  title: string;
  summary: string;
  price: string;
  status: CourseStatus;
  lessons: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type AboutStat = {
  value: string;
  label: string;
  detail: string;
};

export type LinkAction = {
  href: string;
  label: string;
};

export const siteMeta = {
  title: 'JC｜独立站增长诊断手册',
  description:
    '围绕广告、Feed / GMC、追踪归因、CRO、EDM、AI 工作流、SEO / GEO 与利润经营的独立站诊断知识库。',
};

export const navItems: NavItem[] = [
  { href: '/', label: '首页' },
  { href: '/tutorials', label: '知识库' },
  { href: '/resources', label: '速查卡' },
  { href: '/about', label: '关于我' },
  { href: '/subscribe', label: '诊断入口' },
];

export const siteSidebarGroups: SidebarGroup[] = [
  {
    title: '开始阅读',
    links: [
      { href: '/', label: '开门见山', description: '本站说明与阅读方式' },
      { href: '/tutorials', label: '知识库总览', description: '按问题域阅读文章' },
      { href: '/resources', label: '速查卡', description: 'SOP、模板与清单' },
    ],
  },
  {
    title: '获客与数据',
    links: [
      { href: '/topics/ads', label: '广告投放系统', description: '结构、查询、预算与利润' },
      { href: '/topics/feed-gmc', label: 'Feed / GMC', description: '商品数据与审核稳定性' },
      { href: '/topics/measurement', label: '追踪与归因', description: '口径、回传与验收证据' },
    ],
  },
  {
    title: '承接与复利',
    links: [
      { href: '/topics/cro', label: 'CRO / Checkout', description: '页面、信任、路径与支付' },
      { href: '/topics/edm', label: 'EDM / CRM', description: '生命周期、送达与复购' },
      { href: '/topics/ai-workflow', label: 'AI 工作流', description: '任务契约、证据与人工闸门' },
      { href: '/topics/seo-geo', label: 'SEO / GEO', description: '抓取、理解与引用事实层' },
      { href: '/topics/operations', label: '经营与利润', description: '单位经济、风险与停止条件' },
    ],
  },
  {
    title: '方法与边界',
    links: [
      { href: '/about#principles', label: '判断原则', description: '证据、时效和公开边界' },
      { href: '/faq', label: 'FAQ', description: '适用对象与使用方式' },
    ],
  },
];

export const aboutStory = [
  '我是 JC，长期围绕 Shopify 独立站处理流量、Feed / GMC、广告结构、页面体验、EDM、SEO 和运营效率问题。',
  '这个站不复述平台说明书，也不公开任何项目底稿。它只保留可以跨场景复用的诊断顺序、停止条件、验证方法和复合案例。',
  '我更关心一个判断能不能改变下一步动作：问题属于流量、商品数据、追踪、页面承接、留存还是单位经济；证据不足时，就先补证据。',
];

export const aboutPrinciples = [
  '不把相关性写成因果。每个结论都要写清观察条件、反证和停止条件。',
  '不把真实项目当作营销素材。案例一律去标识化、合成化，并明确标注证据边界。',
  '不把 AI 包装成万能工具。AI 必须接受任务契约、回读真实结果，并在人为闸门前停下。',
];

export const aboutStats: AboutStat[] = [
  {
    value: '120',
    label: '诊断型文章',
    detail: '不是按平台堆教程，而是按八个独立站问题域建立判断路径。',
  },
  {
    value: '8',
    label: '问题域',
    detail: '从广告与商品数据一路连接到页面、留存、搜索和利润。',
  },
  {
    value: '3',
    label: '证据标签',
    detail: '通用运营框架、复合场景和验证流程分开表达，不混成真实个案。',
  },
  {
    value: '5',
    label: '发布前审核',
    detail: '质量、重复、隐私、SEO / 内链和构建 / 视觉分别验收。',
  },
];

export const contactHub = {
  title: '带着一个具体问题来',
  description:
    '如果你正在做 Shopify 独立站，最好先说清楚阶段、站点状态、已经做过什么，以及现在最想解决的一个结果。',
  note:
    '先从对应问题域完成自查；如果仍然无法定位，再带着已验证事实、未验证假设和一个明确结果进入诊断。',
  status: ['Shopify 独立站优先', '问题越具体越好', '按验证推进'],
  primaryAction: {
    href: '/tutorials',
    label: '先看诊断文章',
  },
  secondaryAction: {
    href: '/resources',
    label: '拿检查清单',
  },
};

export const aboutContactNotes = [
  '如果你要咨询，最好带着站点阶段、核心问题、已经做过的动作和最想解决的一个结果来。',
  '如果你只是想判断内容是否对口，先看文章和资源就够了，不需要立刻进入咨询。',
  '我不承诺 ROAS、CPA、排名或收入；诊断交付的是证据路径、问题优先级和下一步动作。',
];

export const aboutActions: LinkAction[] = [
  { href: '/tutorials', label: '按问题域看文章' },
  { href: '/resources', label: '查看执行清单' },
  { href: '/subscribe', label: '进入诊断入口' },
];

export const faqs: FaqItem[] = [
  {
    question: '这个站是做什么的？',
    answer: '这是 JC 的个人网站，主线是 Shopify 独立站增长诊断，以及 AI 如何进入真实运营流程。它先展示判断方式，再承接文章、资源、咨询和验证中的模块。',
  },
  {
    question: '第一次进来，应该从哪里开始看？',
    answer: '先把症状写成一句话，再从八个问题域中选择最接近的一层。广告效果异常通常还要同时排查追踪、Feed、页面承接和利润口径。',
  },
  {
    question: '文章和速查卡分别负责什么？',
    answer: '文章解释判断顺序、常见误判和适用边界；速查卡负责把验证动作、输入、输出与停止条件记录下来。两者都不会替代当前平台规则或你的真实业务证据。',
  },
  {
    question: '为什么不把订阅放成唯一 CTA？',
    answer: '现在更重要的是让你先判断内容和问题是否对口。联系入口会统一维护，但不会用一个还没接好的表单制造虚假的转化感。',
  },
  {
    question: '文章里的案例是真实客户案例吗？',
    answer: '标记为“复合场景”的文章由多个常见情境重新组合，名称、顺序和数据均为示意，不对应任何单一客户或项目。本站不会公开项目底稿、账号、截图或可反推数据。',
  },
  {
    question: '平台机制变化后，文章还有效吗？',
    answer: '文章会区分“稳定原则”和“执行前核对当前规则”。涉及界面、政策、归因、自动出价或平台功能的内容，只把诊断逻辑当作入口，执行前必须查当前官方资料并留下核验日期。',
  },
  {
    question: '为什么这里几乎没有新手百科？',
    answer: '官方文档已经能更准确地解释注册、按钮和术语。本站只保留会改变经营判断的内容：先做什么、何时停止、常见误判和如何验证。',
  },
  {
    question: '现在怎么联系你？',
    answer: '从站内诊断入口开始，先准备站点阶段、已验证事实、仍待验证的假设、已经做过的动作和最想改变的一个结果。',
  },
];
