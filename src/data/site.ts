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

export type TutorialCategory = 'edm' | 'cro' | 'shopify' | 'strategy';
export type TutorialSeries = 'edm-foundations' | 'cro-foundations';

export const tutorialCategoryLabels: Record<TutorialCategory, string> = {
  edm: 'EDM',
  cro: 'CRO',
  shopify: 'Shopify 运营',
  strategy: '增长策略',
};

export const tutorialCategoryOrder: TutorialCategory[] = ['edm', 'cro', 'shopify', 'strategy'];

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
  readTime: string;
  publishedAt: Date;
  tags: string[];
  relatedResources: string[];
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
  title: 'JC｜AI x Shopify 独立站增长诊断',
  description:
    'JC 的个人网站，展示 Shopify 独立站增长、Google Ads / Feed、CRO、EDM、SEO 和 AI 工作流的判断方式。',
};

export const navItems: NavItem[] = [
  { href: '/', label: '首页' },
  { href: '/tutorials', label: '知识库' },
  { href: '/resources', label: '速查卡' },
  { href: '/courses', label: '模块总览' },
  { href: '/about', label: '关于我' },
  { href: '/subscribe', label: '联系/咨询' },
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
    title: '问题域',
    links: [
      { href: '/tutorials?category=shopify', label: 'Shopify 运营', description: '后台、支付、履约与基础配置' },
      { href: '/tutorials?category=cro', label: '建站与转化', description: '从结账往回修页面路径' },
      { href: '/tutorials?category=edm', label: '流量与营销', description: 'EDM、触达、留存与复盘' },
      { href: '/tutorials?category=strategy', label: '商业经营', description: '预算、优先级与增长判断' },
    ],
  },
  {
    title: '验证中的交付',
    links: [
      { href: '/courses', label: '课程模块', description: '仍在验证，不包装成答案' },
      { href: '/about#principles', label: '判断原则', description: '内容、咨询和产品化边界' },
      { href: '/faq', label: 'FAQ', description: '先把误会说清楚' },
    ],
  },
];

export const aboutStory = [
  '我是 JC，长期围绕 Shopify 独立站处理流量、Feed / GMC、广告结构、页面体验、EDM、SEO 和运营效率问题。',
  '我不是纯理论型内容创作者，也不是只讲工具的 AI 爱好者。我的主线更偏实操：先在真实业务里处理问题，再把判断沉淀成 SOP、工具、内容、咨询和课程素材。',
  '我习惯先把问题拆清楚，再决定要不要行动。这个习惯有副作用：有时会过度分析。但它也让我适合把模糊问题拆成结构、边界、优先级和下一步动作。',
];

export const aboutPrinciples = [
  '不把“内容信号”直接写成“付费意愿”。曝光、收藏和涨粉只能说明这个问题值得继续观察。',
  '不把一次付费咨询直接写成成熟产品。它证明有人愿意付费，但还没有证明可以规模化复用。',
  '不把 AI 包装成万能工具。AI 必须接进 Feed 检查、页面自查、内容复盘和 SOP 沉淀这些真实流程。',
];

export const aboutStats: AboutStat[] = [
  {
    value: '19',
    label: '小红书内容复盘',
    detail: '已发布笔记按曝光、观看、CTR、收藏、涨粉和分享复盘，不只看点赞。',
  },
  {
    value: '2',
    label: '高信号内容方向',
    detail: '独立站能力判断题，以及 AI x Shopify 工作流，是目前更值得继续押的主线。',
  },
  {
    value: 'L3',
    label: '1 对 1 咨询验证',
    detail: '已有付费验证，但还不把它写成可规模化产品；服务模板仍在打磨。',
  },
  {
    value: '6',
    label: '站内资源框架',
    detail: 'CRO、EDM、Shopify 结账和路径检查先做成轻量清单，方便回查。',
  },
];

export const contactHub = {
  title: '带着一个具体问题来',
  description:
    '如果你正在做 Shopify 独立站，最好先说清楚阶段、站点状态、已经做过什么，以及现在最想解决的一个结果。',
  note:
    '如果你是从小红书或其他社媒过来的，现阶段最直接的方式仍然是回到你看到内容的平台私信我。站内公开入口会逐步补齐，但不会用一个没接好的表单挡在最前面。',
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
  '课程和系统服务仍在验证期；没有验证到可复用交付前，我不会把它写成成熟产品。',
];

export const aboutActions: LinkAction[] = [
  { href: '/tutorials', label: '按系列看文章' },
  { href: '/resources', label: '先收资源入口' },
  { href: '/subscribe', label: '看联系与更新' },
];

export const faqs: FaqItem[] = [
  {
    question: '这个站是做什么的？',
    answer: '这是 JC 的个人网站，主线是 Shopify 独立站增长诊断，以及 AI 如何进入真实运营流程。它先展示判断方式，再承接文章、资源、咨询和验证中的模块。',
  },
  {
    question: '第一次进来，应该从哪里开始看？',
    answer: '如果你有具体问题，先从首页的问题地图看自己卡在哪一层；如果你只是想判断是否对口，先看文章页的 CRO 和 EDM 系列。',
  },
  {
    question: '免费内容、资源和课程分别负责什么？',
    answer: '免费文章负责解释问题和判断顺序，资源页负责给清单与框架，课程页只放仍在验证的模块方向，不把 L0 / L1 的东西写成成熟产品。',
  },
  {
    question: '为什么不把订阅放成唯一 CTA？',
    answer: '现在更重要的是让你先判断内容和问题是否对口。联系入口会统一维护，但不会用一个还没接好的表单制造虚假的转化感。',
  },
  {
    question: '现在怎么联系你？',
    answer: '如果你从小红书或社媒内容过来，先回到原平台私信是最直接的方式。站内会继续补公开入口，但咨询前最好先准备好站点阶段和具体问题。',
  },
];
