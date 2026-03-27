export type NavItem = {
  href: string;
  label: string;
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
    description: '按顺序把 EDM 的起步判断、基础 Flow 和进阶节奏走完。',
  },
  'cro-foundations': {
    label: 'CRO 系列',
    shortLabel: 'CRO',
    title: '从诊断到修复，把顺序先摆正',
    description: '先判断问题在哪，再决定每一步该怎么修，不靠拍脑袋改站。',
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

export type CourseStatus = '热门' | '新课' | '即将上线';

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
  title: 'JC 的增长笔记',
  description: '围绕 Shopify 独立站增长的中文内容站，先讲 EDM、CRO 和执行顺序，再承接资源与后续课程。',
};

export const navItems: NavItem[] = [
  { href: '/', label: '首页' },
  { href: '/tutorials', label: '教程' },
  { href: '/resources', label: '资源' },
  { href: '/courses', label: '课程' },
  { href: '/about', label: '关于' },
  { href: '/faq', label: 'FAQ' },
];

export const aboutStory = [
  '我是 JC，长期围绕 Shopify 独立站增长做运营与内容整理，公开主线先聚焦 EDM 和 CRO。',
  '这个站不是把碎片笔记直接搬上网，而是把反复验证过的判断逻辑、执行顺序和可复用框架整理成更适合公开阅读的版本。',
  '我更在意的是先把问题诊断对，再决定要不要上工具、做流程或买课程，而不是把每个页面都写成强销售话术。',
];

export const aboutPrinciples = [
  '先讲判断框架，再讲工具和动作，不用花哨术语替代思考。',
  '先把结构搭稳，再慢慢补模板、课程和承接层，不靠假进度条制造热闹。',
  '优先公开真正能复用的东西：清单、顺序、决策方式，而不只是一堆观点。',
];

export const aboutStats: AboutStat[] = [
  {
    value: '18',
    label: '已上线教程',
    detail: 'EDM 和 CRO 两条主线已经能从首页、列表一路读到详情页。',
  },
  {
    value: '6',
    label: '资源入口',
    detail: 'SOP、模板、清单、速查和工具栈都已经有清晰承接位。',
  },
  {
    value: '2',
    label: '优先主线',
    detail: '先把 EDM / CRO 讲透，再决定后面怎么扩 Shopify 和增长专题。',
  },
];

export const contactHub = {
  title: '联系与更新',
  description:
    '站内先把联系入口和更新路径收在一个地方。邮件提醒只保留为次要入口，不再伪装成已经可用的主转化表单。',
  note:
    '如果你是从小红书或其他社媒过来的，现阶段最直接的方式仍然是回到你看到内容的平台私信我。站内公开联系链接补齐后，也会先统一放在这里。',
  status: ['联系入口优先', '邮件提醒后补', '站内持续更新'],
  primaryAction: {
    href: '/tutorials',
    label: '先看教程',
  },
  secondaryAction: {
    href: '/resources',
    label: '去资源页',
  },
};

export const aboutContactNotes = [
  '现阶段公开联系入口还没全部补齐，所以我先把死掉的邮箱表单撤掉，避免用户点进去却没有下一步。',
  '后续小红书、飞书群或公众号入口会统一维护在同一个承接位里，不再散落在各个页面里各写一套。',
  '如果你现在只是想判断内容是否对口，最有效的方式仍然是先从教程系列和资源页走一遍。',
];

export const aboutActions: LinkAction[] = [
  { href: '/tutorials', label: '按系列看教程' },
  { href: '/resources', label: '先收资源入口' },
  { href: '/subscribe', label: '看联系与更新' },
];

export const faqs: FaqItem[] = [
  {
    question: '这个站是做什么的？',
    answer: '这是一个围绕 Shopify 独立站增长的中文内容站，公开内容先聚焦 EDM、CRO、Shopify 运营和增长判断。',
  },
  {
    question: '第一次进来，应该从哪里开始看？',
    answer: '建议先从教程页的系列入口开始。EDM 和 CRO 都已经按顺序整理好了，不需要先看最新一篇。',
  },
  {
    question: '免费内容、资源和课程分别负责什么？',
    answer: '免费教程负责解释问题和判断顺序，资源页负责给清单与框架，课程页现在只承接方向说明，不提前制造已开卖的错觉。',
  },
  {
    question: '为什么不把订阅放成唯一 CTA？',
    answer: '你的用户更多来自小红书和私域交流。邮件提醒可以保留，但不该变成站内唯一出口，更不该用一个还没接好的假表单挡在最前面。',
  },
  {
    question: '现在怎么联系你？',
    answer: '当前站内会先把联系说明统一放在“联系与更新”页。真实社媒和群入口补齐后，也会优先更新到那里；邮件提醒只保留为次要承接。',
  },
];
